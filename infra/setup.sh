#!/usr/bin/env bash
# chonghoe 정적 사이트 AWS 최초 구성 (한 번만 실행, 다시 실행해도 안전)
#   비공개 S3(us-east-1) + CloudFront(OAC) + GitHub Actions OIDC 배포 역할
#
# 이 계정은 조직 정책(SCP)으로 CloudFormation이 막혀 있고 S3는 us-east-1만 허용되어
# CloudFormation 대신 AWS CLI로 직접 만든다.
#
# 사용:  AWS_PROFILE=personal bash infra/setup.sh
set -euo pipefail

REGION="us-east-1"
REPO="${GITHUB_REPO:-kangdh208/chonghoe}"
BRANCH="${GITHUB_BRANCH:-main}"
ROLE_NAME="chonghoe-github-deploy"
OIDC_HOST="token.actions.githubusercontent.com"
CACHE_POLICY_ID="658327ea-f89d-4fab-a63d-7e88639e58f6" # Managed-CachingOptimized

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
BUCKET="chonghoe-site-${ACCOUNT_ID}"
OAC_NAME="chonghoe-oac-${ACCOUNT_ID}"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
# Windows(Git Bash)에서는 aws.exe 가 file:// 경로를 윈도우 형식으로 받아야 함
if command -v cygpath >/dev/null 2>&1; then TMPF=$(cygpath -m "$TMP"); else TMPF="$TMP"; fi
echo "계정 ${ACCOUNT_ID} / 버킷 ${BUCKET} / 저장소 ${REPO}@${BRANCH}"

# 1) S3 버킷 (비공개)
if aws s3api head-bucket --bucket "$BUCKET" 2>/dev/null; then
  echo "· S3 버킷 있음"
else
  aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" >/dev/null
  echo "· S3 버킷 생성"
fi
aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true
aws s3api put-bucket-ownership-controls --bucket "$BUCKET" \
  --ownership-controls 'Rules=[{ObjectOwnership=BucketOwnerEnforced}]'

# 2) CloudFront Origin Access Control
OAC_ID=$(aws cloudfront list-origin-access-controls \
  --query "OriginAccessControlList.Items[?Name=='${OAC_NAME}'].Id | [0]" --output text)
if [ "$OAC_ID" = "None" ] || [ -z "$OAC_ID" ]; then
  OAC_ID=$(aws cloudfront create-origin-access-control --origin-access-control-config \
    "Name=${OAC_NAME},SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3" \
    --query OriginAccessControl.Id --output text)
  echo "· OAC 생성 ${OAC_ID}"
else
  echo "· OAC 있음 ${OAC_ID}"
fi

# 3) CloudFront 배포
DIST_ID=$(aws cloudfront list-distributions \
  --query "DistributionList.Items[?Comment=='chonghoe-site'].Id | [0]" --output text)
if [ "$DIST_ID" = "None" ] || [ -z "$DIST_ID" ]; then
  cat > "$TMP/dist.json" <<JSON
{
  "CallerReference": "chonghoe-$(date +%s)",
  "Comment": "chonghoe-site",
  "Enabled": true,
  "DefaultRootObject": "index.html",
  "HttpVersion": "http2and3",
  "PriceClass": "PriceClass_200",
  "Origins": { "Quantity": 1, "Items": [{
    "Id": "s3-site",
    "DomainName": "${BUCKET}.s3.${REGION}.amazonaws.com",
    "OriginAccessControlId": "${OAC_ID}",
    "S3OriginConfig": { "OriginAccessIdentity": "" }
  }]},
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-site",
    "ViewerProtocolPolicy": "redirect-to-https",
    "Compress": true,
    "CachePolicyId": "${CACHE_POLICY_ID}",
    "AllowedMethods": { "Quantity": 2, "Items": ["GET","HEAD"],
      "CachedMethods": { "Quantity": 2, "Items": ["GET","HEAD"] } }
  },
  "CustomErrorResponses": { "Quantity": 1, "Items": [{
    "ErrorCode": 403, "ResponseCode": "404", "ResponsePagePath": "/index.html", "ErrorCachingMinTTL": 60
  }]}
}
JSON
  DIST_ID=$(aws cloudfront create-distribution --distribution-config "file://$TMPF/dist.json" \
    --query Distribution.Id --output text)
  echo "· CloudFront 배포 생성 ${DIST_ID}"
else
  echo "· CloudFront 배포 있음 ${DIST_ID}"
fi
DIST_DOMAIN=$(aws cloudfront get-distribution --id "$DIST_ID" --query Distribution.DomainName --output text)
DIST_ARN="arn:aws:cloudfront::${ACCOUNT_ID}:distribution/${DIST_ID}"

# 4) 버킷 정책: 이 CloudFront 배포만 읽기 허용
cat > "$TMP/bucket-policy.json" <<JSON
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "AllowCloudFrontRead",
    "Effect": "Allow",
    "Principal": { "Service": "cloudfront.amazonaws.com" },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::${BUCKET}/*",
    "Condition": { "StringEquals": { "AWS:SourceArn": "${DIST_ARN}" } }
  }]
}
JSON
aws s3api put-bucket-policy --bucket "$BUCKET" --policy "file://$TMPF/bucket-policy.json"
echo "· 버킷 정책 적용"

# 5) GitHub OIDC 공급자
OIDC_ARN="arn:aws:iam::${ACCOUNT_ID}:oidc-provider/${OIDC_HOST}"
if aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$OIDC_ARN" >/dev/null 2>&1; then
  echo "· OIDC 공급자 있음"
else
  aws iam create-open-id-connect-provider --url "https://${OIDC_HOST}" \
    --client-id-list sts.amazonaws.com >/dev/null
  echo "· OIDC 공급자 생성"
fi

# 6) 배포 역할 (이 저장소의 지정 브랜치만 사용 가능)
cat > "$TMP/trust.json" <<JSON
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Principal": { "Federated": "${OIDC_ARN}" },
    "Action": "sts:AssumeRoleWithWebIdentity",
    "Condition": { "StringEquals": {
      "${OIDC_HOST}:aud": "sts.amazonaws.com",
      "${OIDC_HOST}:sub": "repo:${REPO}:ref:refs/heads/${BRANCH}"
    }}
  }]
}
JSON
cat > "$TMP/deploy-policy.json" <<JSON
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:ListBucket", "Resource": "arn:aws:s3:::${BUCKET}" },
    { "Effect": "Allow", "Action": ["s3:GetObject","s3:PutObject","s3:DeleteObject"], "Resource": "arn:aws:s3:::${BUCKET}/*" },
    { "Effect": "Allow", "Action": "cloudfront:CreateInvalidation", "Resource": "${DIST_ARN}" }
  ]
}
JSON
if aws iam get-role --role-name "$ROLE_NAME" >/dev/null 2>&1; then
  aws iam update-assume-role-policy --role-name "$ROLE_NAME" --policy-document "file://$TMPF/trust.json"
  echo "· 배포 역할 있음 (신뢰 정책 갱신)"
else
  aws iam create-role --role-name "$ROLE_NAME" \
    --description "GitHub Actions deploy for chonghoe site" \
    --assume-role-policy-document "file://$TMPF/trust.json" >/dev/null
  echo "· 배포 역할 생성"
fi
aws iam put-role-policy --role-name "$ROLE_NAME" --policy-name deploy-site \
  --policy-document "file://$TMPF/deploy-policy.json"
ROLE_ARN=$(aws iam get-role --role-name "$ROLE_NAME" --query Role.Arn --output text)

echo
echo "AWS_REGION=${REGION}"
echo "AWS_ROLE_ARN=${ROLE_ARN}"
echo "S3_BUCKET=${BUCKET}"
echo "CLOUDFRONT_DISTRIBUTION_ID=${DIST_ID}"
echo "SITE_URL=https://${DIST_DOMAIN}"

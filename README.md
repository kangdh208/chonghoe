# chonghoe

2026년 대학가 ‘조희대 대법원장 탄핵소추 규탄’ 학생총회 현황을 전국·지역별로 보여 주는 인포그래픽 사이트입니다.
가결은 초록, 부결은 노랑이며 많을수록 진하게 표시됩니다.

## 구조

```
site/index.html          페이지 (HTML/CSS/JS 한 파일)
site/data.js             데이터 — 대학별 총회, 미정 목록, 시·도별 4년제 대학 수
scripts/check.mjs        CI 검사 (스크립트 문법 + 데이터 형식)
infra/site.yml           AWS CloudFormation: S3(비공개) + CloudFront + GitHub OIDC 배포 역할
.github/workflows/deploy.yml   main 에 push 하면 검사 → S3 업로드 → CloudFront 캐시 무효화
```

## 데이터 갱신

`site/data.js` 만 고치면 됩니다. `result` 는 `가결 | 부결 | 무산 | 예정` 중 하나, `region` 은 17개 시·도 이름입니다.
커밋해서 main 에 push 하면 자동 배포됩니다. 로컬에서 미리 검사하려면 `node scripts/check.mjs`.

로컬 미리보기:

```
python -m http.server 8787 --directory site
```

주소창에 `#지역=서울&결과=가결` 처럼 붙이면 필터된 화면으로 열립니다.

## AWS 최초 1회 설정

개인 AWS 계정 프로필(예: `personal`)로 스택을 만듭니다.

```
aws cloudformation deploy --profile personal --region ap-northeast-2 \
  --stack-name chonghoe-site --template-file infra/site.yml \
  --capabilities CAPABILITY_NAMED_IAM
# 계정에 GitHub OIDC 공급자가 이미 있으면 --parameter-overrides CreateOidcProvider=false

aws cloudformation describe-stacks --profile personal --region ap-northeast-2 \
  --stack-name chonghoe-site --query "Stacks[0].Outputs"
```

출력된 `DeployRoleArn`, `BucketName`, `DistributionId` 를 `.github/workflows/deploy.yml` 의 `env` 에 넣고 push 하면 배포가 시작됩니다.
사이트 주소는 `SiteUrl` 입니다. 배포 역할은 이 저장소의 main 브랜치에서만 쓸 수 있고, 액세스 키는 저장하지 않습니다.

## 출처

- 총회 목록: 나무위키 「2026년 대학가 조희대 탄핵 규탄 학생총회」
- 시·도별 4년제 대학 수: 대학알리미 2025 공시 기준 지역별 목록 (분교·제2캠퍼스 포함, 전문대 제외)

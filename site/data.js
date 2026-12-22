// ─────────────────────────────────────────────────────────────
// 2026년 대학가 '조희대 대법원장 탄핵소추 규탄' 학생총회 데이터
// 출처: 나무위키 「2026년 대학가 조희대 탄핵 규탄 학생총회」 (2026-12-22 10:51 수정본)
// 이 파일만 고치면 페이지 전체가 갱신됩니다.
//
// result: "가결" | "부결" | "무산" | "예정"
//   - 무산: 정족수 미달 등으로 표결 자체가 이뤄지지 못한 경우
//   - 표수(yes/no/abstain)는 '규탄 결의' 안건 기준
// region: 서울 경기 인천 강원 충북 충남 세종 대전 전북 전남 광주 경북 경남 대구 울산 부산 제주
// 모르는 값은 null.
// ─────────────────────────────────────────────────────────────

window.UPDATED_AT = "2026-12-22 10:51";
window.SOURCE_URL = "https://namu.wiki/w/2026%EB%85%84%20%EB%8C%80%ED%95%99%EA%B0%80%20%EC%A1%B0%ED%9D%AC%EB%8C%80%20%ED%83%84%ED%95%B5%20%EA%B7%9C%ED%83%84%20%ED%95%99%EC%83%9D%EC%B4%9D%ED%9A%8C";

window.ASSEMBLIES = [
  { name: "고려대", campus: "", region: "서울", result: "가결",
    date: "2026-12-18", time: null, place: "중앙광장", quorum: 2000,
    yes: 2166, no: 9, abstain: 26,
    agenda: "조희대 대법원장 탄핵소추안 통과에 대한 규탄 결의에 관한 건" },

  { name: "중앙대", campus: "서울캠퍼스", region: "서울", result: "가결",
    date: "2026-12-21", time: "17:30", place: "영신관 앞 잔디광장", quorum: 2384,
    yes: 2521, no: 7, abstain: 275,
    agenda: "조희대 대법원장 탄핵소추안 통과에 대한 규탄 결의에 관한 건" },

  { name: "중앙대", campus: "다빈치캠퍼스", region: "경기", result: "가결",
    date: "2026-12-21", time: "17:00", place: "금잔디동산", quorum: 456,
    yes: 531, no: 8, abstain: 7,
    agenda: "대법원장(조희대) 탄핵소추에 대한 규탄 건" },

  { name: "부산대", campus: "", region: "부산", result: "가결",
    date: "2026-12-21", time: "18:00", place: "시월광장 넉넉한 터", quorum: 3164,
    yes: 3487, no: 14, abstain: 28,
    agenda: "대법원장 탄핵소추안 가결에 대한 규탄 결의에 대한 건" },

  { name: "연세대", campus: "신촌", region: "서울", result: "가결",
    date: "2026-12-22", time: "00:00", place: "중앙도서관 앞 잔디광장", quorum: 2710,
    yes: 2714, no: 13, abstain: 53,
    agenda: "조희대 대법원장 탄핵소추안 통과에 대한 규탄 결의에 관한 건" },

  { name: "단국대", campus: "죽전캠퍼스", region: "경기", result: "예정",
    date: "2026-12-22", time: "16:00", place: "범정관 분수대", quorum: 2628,
    agenda: "조희대 대법원장 탄핵소추안 가결에 대한 규탄 결의에 관한 건" },

  { name: "서강대", campus: "", region: "서울", result: "예정",
    date: "2026-12-22", time: "18:00", place: "청년광장", quorum: 901,
    agenda: "조희대 대법원장 탄핵소추안 통과에 대한 규탄 결의에 관한 건" },

  { name: "서울대", campus: "관악캠퍼스", region: "서울", result: "예정",
    date: "2026-12-22", time: "18:30", place: "아크로폴리스 광장", quorum: 1631,
    agenda: "대법원장 탄핵소추안 가결에 대한 학생사회 규탄 결의" },

  { name: "경희대", campus: "서울캠퍼스", region: "서울", result: "예정",
    date: "2026-12-22", time: "19:00", place: "노천극장", quorum: null,
    agenda: "대법원장 탄핵소추안 통과 규탄 결의에 관한 건" },

  { name: "이화여대", campus: "", region: "서울", result: "예정",
    date: "2026-12-22", time: "19:00", place: "대강당", quorum: 1485,
    agenda: "대법원장 탄핵소추안 가결에 대한 학교 내 입장 및 향후 대응 논의" },

  { name: "서울시립대", campus: "", region: "서울", result: "예정",
    date: "2026-12-23", time: "10:00", place: "대강당", quorum: null,
    agenda: "국회의 대법원장 탄핵소추 규탄 결의에 관한 논의" },

  { name: "서울과기대", campus: "", region: "서울", result: "예정",
    date: "2026-12-23", time: "13:00", place: "붕어방 잔디밭", quorum: 445,
    agenda: "조희대 대법원장 탄핵소추에 관한 중앙운영위원회 입장문 채택 여부" },

  { name: "한양대", campus: "서울캠퍼스", region: "서울", result: "예정",
    date: "2026-12-23", time: "13:00", place: "노천극장", quorum: null,
    agenda: "대법원장 탄핵소추안 통과에 대한 규탄 결의" },

  { name: "성균관대", campus: "인문사회·자연과학 연석", region: "서울", result: "예정",
    date: "2026-12-23", time: "13:00", place: "인문사회과학캠퍼스 금잔디광장", quorum: 1842,
    agenda: "조희대 대법원장 탄핵소추안 국회 통과에 대한 규탄 결의에 관한 건" },

  { name: "전남대", campus: "", region: "광주", result: "예정",
    date: "2026-12-23", time: "13:00", place: "민주마루", quorum: 1523,
    agenda: "대법원장 탄핵소추에 대한 전남대학교 학생사회 공식 입장 결정" },

  { name: "건국대", campus: "", region: "서울", result: "예정",
    date: "2026-12-23", time: "14:00", place: "노천극장", quorum: null,
    agenda: "대법원장 탄핵소추안 가결에 대한 학생사회 규탄 결의의 안" },

  { name: "아주대", campus: "", region: "경기", result: "예정",
    date: "2026-12-23", time: "17:30", place: "노천극장", quorum: 1055,
    agenda: "대법원장 탄핵소추안 국회 통과에 대한 규탄 결의의 건" },

  { name: "포항공대", campus: "", region: "경북", result: "예정",
    date: "2026-12-23", time: "22:00", place: "대강당", quorum: 606,
    agenda: "대법원장 탄핵소추안에 관한 논의안" },

  { name: "전북대", campus: "", region: "전북", result: "예정",
    date: "2026-12-28", time: "18:00", place: "역사의 광장", quorum: 1000,
    agenda: "대법원장 탄핵소추안 가결에 대한 규탄 결의에 관한 건" },

  { name: "경북대", campus: "", region: "대구", result: "예정",
    date: "2026-12-28", time: "18:30", place: "대운동장", quorum: 2000,
    agenda: "대법원장 탄핵소추안 가결 규탄 결의의 건 외 2건" },

  { name: "홍익대", campus: "", region: "서울", result: "예정",
    date: "2026-12-29", time: "20:00", place: "대운동장", quorum: 1000,
    agenda: "대법원장 탄핵소추안 통과에 대한 규탄 결의에 관한 건" },
];

// 소집 추진 중이지만 일정 미정 — 집계에는 포함하지 않음
window.UNDECIDED = [
  { name: "동국대", region: "서울", note: "소집 서명 요건 충족, 일정 미확정" },
  { name: "충북대", region: "충북", note: "충남대와 연합 총회 계획" },
  { name: "충남대", region: "대전", note: "충북대와 연합 총회 계획" },
  { name: "가톨릭대", region: "경기", note: "12/22 확대운영위에서 소집 요구 심의" },
  { name: "한국외대", region: "서울", note: "연합 시국대회 참여, 총회 논의 미공표" },
  { name: "강원대", region: "강원", note: "" },
  { name: "숙명여대", region: "서울", note: "" },
];

// 시·도별 전체 4년제 대학 수 (분교·제2캠퍼스 포함, 전문대 제외)
// 출처: opdada.com/univ — 대학알리미 2025 공시 기준 정리
window.REGION_TOTALS_SOURCE = "https://opdada.com/univ/";
window.REGION_TOTALS = {
  서울: 43, 부산: 15, 대구: 4, 인천: 6, 광주: 11, 대전: 12, 울산: 2, 세종: 3,
  경기: 37, 강원: 14, 충북: 12, 충남: 17, 전북: 10, 전남: 12, 경북: 20, 경남: 12, 제주: 3,
};

// 대학별 상징색 · 교표 (logo 가 없으면 상징색 원 안에 short 약칭을 표시)
// 교표를 바꾸거나 추가하려면 site/logos/ 에 파일을 넣고 logo 경로를 적으세요.
window.UNI_STYLE = {
  고려대:     { color: "#8B0029", short: "고려", logo: "logos/korea.svg" },
  중앙대:     { color: "#1A5EB8", short: "중앙", logo: "logos/cau.png" },
  부산대:     { color: "#005BAC", short: "부산", logo: "logos/pnu.png" },
  연세대:     { color: "#003876", short: "연세", logo: "logos/yonsei.ico" },
  단국대:     { color: "#00529B", short: "단국", logo: "logos/dku.png" },
  서강대:     { color: "#B60005", short: "서강", logo: "logos/sogang.svg" },
  서울대:     { color: "#0F2C6B", short: "서울", logo: "logos/snu.png" },
  경희대:     { color: "#A40F16", short: "경희", logo: "logos/khu.svg" },
  이화여대:   { color: "#00462A", short: "이화", logo: "logos/ewha.png" },
  서울시립대: { color: "#004094", short: "시립", logo: "logos/uos.svg" },
  서울과기대: { color: "#B5122E", short: "과기", logo: "logos/seoultech.svg" },
  한양대:     { color: "#0E4A84", short: "한양", logo: "logos/hanyang.svg" },
  성균관대:   { color: "#00653E", short: "성균", logo: "logos/skku.svg" },
  전남대:     { color: "#00704A", short: "전남", logo: "logos/jnu.svg" },
  건국대:     { color: "#036B3F", short: "건국", logo: "logos/konkuk.svg" },
  아주대:     { color: "#0060A9", short: "아주", logo: "logos/ajou.png" },
  포항공대:   { color: "#C8102E", short: "포스텍", logo: "logos/postech.svg" },
  전북대:     { color: "#7A1F3D", short: "전북", logo: "logos/jbnu.ico" },
  경북대:     { color: "#C8102E", short: "경북", logo: "logos/knu.ico" },
  홍익대:     { color: "#1D3A8A", short: "홍익", logo: "logos/hongik.svg" },
};

// 대학 슬로건 (기존 목록 우선, 없는 곳은 사용자 제공 추가 목록으로 보충, 2026-12-22)
window.SLOGANS = {
  서울대: "누군가 조국의 미래를 묻거든 고개를 들어 관악을 보게 하라",
  포항공대: "100%를 위한 1%",
  연세대: "진리가 너희를 자유케 하리라",
  고려대: "너의 젊음을 고대에 걸어라, 고대는 너에게 세계를 걸겠다.",
  서강대: "그대 서강의 자랑이듯, 서강 그대의 자랑이어라",
  성균관대: "예로부터 나라의 인재는 성균에 모여 왔으니, 그대의 머묾이 우연이겠는가",
  한양대: "The Engine of Korea",
  중앙대: "한국에서 중앙으로 세계의 중앙으로",
  경희대: "그대, 살아 숨 쉬는 한 경희의 이름으로 전진하라",
  한국외대: "Come to HUFS, Meet the World!",
  서울시립대: "U, Our Star! 서울과 시대를 밝히는 별이 되어라!",
  이화여대: "세상은 이화에게 물었고, 이화는 그대를 답했다",
  건국대: "건국, 세계를 이끌 녹색의 물결",
  전남대: "다 함께, 세계로 미래로! Together CNU",
  동국대: "역사를 걸으면 동국이 보이고 동국을 걸으면 역사가 된다",
  홍익대: "산업과 예술의 만남",
  숙명여대: "세상을 바꾸는 부드러운 힘",
  단국대: "도전하는 지성, 세계를 향한 창조",
  서울과기대: "우리의 상상이 미래를 만든다",
  아주대: "아시아의 횃불에서 민족의 횃불이 되자",
  부산대: "시대를 열어가는 담대한 지성",
  경북대: "진리를 담아 세계로, 꿈을 담아 미래로!",
  가천대: "보아라, 아름다운 샘에 비친 그대의 무한한 가능성을",
  가톨릭대: "생명과 진리를 향하여 (AD VITAM ET VERITATEM)",
  경기대: "그대여 세계를 열어, 미래를 리드하는 경기인이 되리라 (Open the world, Lead the future)",
  경남대: "경남의 힘 경남대학교 / power ku",
  경상국립대: "경남에서 세계를 선도하는 명문대학",
  경찰대: "이곳을 거쳐가는 이여, 조국은 그대를 믿노라",
  계명대: "지역과 세계를 향해 빛을 여는 대학",
  광운대: "광운은 그대를 품은 구름이 되리니, 그대는 세상을 밝힐 참빛이 되어라.",
  공주대: "A Dream for the Future, A Challenge to Lead the World (미래를 향한 꿈, 세계를 향한 도전)",
  금오공대: "미래 공학을 선도하는 대학",
  부경대: "모두의 미래! 함께하는 꿈!, 청년 부경! 꿈을 펼쳐라!",
  한국교통대: "세상에 통하는 대학",
  국민대: "기업가정신, 국민대학교",
  DGIST: "혁신으로 세상을 바꾸는 융복합 대학",
  대구한의대: "건강한 인재를 양성하는 대학/글로벌 인재 양성 명문대학/전통과 현대의 융합",
  덕성여대: "덕성은 그대를 품으리니, 그대는 세상을 품으라.",
  동덕여대: "세상을 바꾸는 그대, 동덕에서 피어나라.",
  상명대: "Global sangmyung, Dynamic sangmyung! 더 넓은 세상으로 도약합니다",
  성신여대: "성신이기에 가능하고 성신이기에 당연합니다.",
  세종대: "창조하라 세종처럼",
  명지대: "Your Future Begins Here!",
  백석대: "기독교 대학의 글로벌 리더",
  서경대: "그대 앞엔 세계, 그대 곁엔 서경.",
  서울여대: "우리는 나보다 똑똑합니다. 나는 꿈꾸고 우리는 이룹니다.",
  숭실대: "역사로 미래를 여는 대학",
  UNIST: "First in Change",
  울산대: "어디에 있어도 희망이 되는 이름",
  원광대: "기(氣)가 충만한 대학! 격(格)이 다른 대학!",
  인천대: "INspiring U",
  인하대: "세계는 변화에 의하여, 변화는 그대로 인하여",
  전북대: "알찬 대학 따뜻한 동행",
  제주대: "기본에 충실한 대학, 미래를 준비하는 대학",
  조선대: "지역과 함께 100년, 학생과 함께 미래로!",
  차의과학대: "인류에게 건강과 희망을 주는 대학, 학생이 행복한 대학",
  충남대: "위대한 미래를 향한 새로운 출발",
  충북대: "함께 여는 역동적 미래",
  한국공대: "공학을 선도하는 미래의 주역",
  한국교원대: "Teacher of Teachers",
  한국기술교육대: "사람을 향하는 기술, 사람을 바꾸는 교육",
  한서대: "지역을 품고 세계로 날다",
  한성대: "세계로 뻗어나가는 한성, 한성으로 모여드는 세계",
};

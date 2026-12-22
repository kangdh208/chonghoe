// CI 검사: 페이지 스크립트 문법과 data.js 데이터 형식을 확인합니다.
import fs from "node:fs";
import vm from "node:vm";

const html = fs.readFileSync("site/index.html", "utf8");
const inline = html.split("<script>")[1]?.split("</script>")[0];
if (!inline) throw new Error("index.html 에서 인라인 스크립트를 찾지 못했습니다");
new vm.Script(inline, { filename: "index.html <script>" });

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync("site/data.js", "utf8"), ctx, { filename: "data.js" });
const w = ctx.window;

const REGIONS = ["서울","부산","대구","인천","광주","대전","울산","세종","경기","강원","충북","충남","전북","전남","경북","경남","제주"];
const RESULTS = ["가결","부결","무산","예정"];
const errors = [];

if (!Array.isArray(w.ASSEMBLIES) || !w.ASSEMBLIES.length) errors.push("ASSEMBLIES 가 비어 있습니다");
(w.ASSEMBLIES || []).forEach((d, i) => {
  const at = `ASSEMBLIES[${i}] ${d.name ?? "?"}`;
  if (!d.name) errors.push(`${at}: name 없음`);
  if (!REGIONS.includes(d.region)) errors.push(`${at}: region "${d.region}" 이 올바르지 않음`);
  if (!RESULTS.includes(d.result)) errors.push(`${at}: result "${d.result}" 이 올바르지 않음`);
  if (d.date && !/^\d{4}-\d{2}-\d{2}$/.test(d.date)) errors.push(`${at}: date 형식은 YYYY-MM-DD`);
  if ((d.result === "가결" || d.result === "부결") && d.yes == null) errors.push(`${at}: 표결 결과인데 yes 가 없음`);
});
(w.UNDECIDED || []).forEach((d, i) => {
  if (!REGIONS.includes(d.region)) errors.push(`UNDECIDED[${i}] ${d.name}: region "${d.region}" 이 올바르지 않음`);
});
for (const r of REGIONS) {
  if (typeof w.REGION_TOTALS?.[r] !== "number") errors.push(`REGION_TOTALS.${r} 없음`);
}

if (errors.length) {
  console.error(errors.map(e => "✗ " + e).join("\n"));
  process.exit(1);
}
console.log(`✓ 총회 ${w.ASSEMBLIES.length}곳, 미정 ${(w.UNDECIDED || []).length}곳, 지역 ${REGIONS.length}개 확인`);

// 콘텐츠 검사기. 실행: node scripts/check-content.mjs
// GitHub에 올리면 자동으로 돌고, 문제가 있으면 배포를 멈추고 어느 파일 몇 번째 항목이 틀렸는지 알려 줍니다.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "site");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const files = [...html.matchAll(/<script src="(content\/[^"]+)"/g)].map(m => m[1]);
const listed = new Set(files);
const onDisk = fs.readdirSync(path.join(root, "content")).filter(f => f.endsWith(".js")).map(f => "content/" + f);

const errors = [], warns = [];
const err = (f, m) => errors.push(`✗ ${f}: ${m}`);
const warn = (f, m) => warns.push(`! ${f}: ${m}`);

for (const f of onDisk) if (!listed.has(f)) err(f, "index.html에 <script src=\"" + f + "\">가 없어서 사이트에 안 보입니다. 새 파일을 만들었다면 index.html에 한 줄 추가하세요.");

const data = {}, origin = {};
const Q25 = { add(k, arr) { if (!Array.isArray(arr)) throw new Error(`Q25.add("${k}", ...)의 두 번째 값은 [ ] 목록이어야 합니다`); (data[k] ||= []).push(...arr); arr.forEach((x, j) => (origin[k] ||= []).push([this.file, j + 1, x && (x.id || x.term || x.name || x.no)])); } };
for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), "utf8");
  Q25.file = f;
  try { vm.runInNewContext(code, { Q25, Math, console }, { filename: f }); }
  catch (e) { err(f, `파일을 읽을 수 없습니다 (쉼표·따옴표·괄호를 확인하세요): ${e.message.split("\n")[0]}`); }
}
const where = (k, i) => { const o = (origin[k] || [])[i] || [k, i + 1]; return `${o[0]} ${o[1]}번째 항목${o[2] != null ? ` (${o[2]})` : ""}`; };

const FIELDS = ["물", "화", "생", "지", "공", "실"];
const concepts = data.concepts || [], std = data.standards || [], subjects = data.subjects || [];
const ids = new Set(), words = new Map();
const subjNames = new Set(subjects.map(s => s.name));
concepts.forEach((c, i) => {
  const w = where("concepts", i);
  for (const k of ["id", "term", "subject", "field", "code", "def"]) if (!c[k] || typeof c[k] !== "string") err(w, `"${k}"가 비었거나 글자가 아닙니다`);
  if (c.id && !/^[a-z0-9-]+$/.test(c.id)) err(w, `id "${c.id}"는 영문 소문자, 숫자, - 만 쓸 수 있습니다`);
  if (ids.has(c.id)) err(w, `id "${c.id}"가 다른 개념과 겹칩니다`); ids.add(c.id);
  if (c.field && !FIELDS.includes(c.field)) err(w, `field는 ${FIELDS.join("·")} 중 하나여야 합니다 (지금: ${c.field})`);
  if (c.subject && !subjNames.has(c.subject)) err(w, `subject "${c.subject}"가 subjects.js에 없습니다`);
  if (!Array.isArray(c.points) || !c.points.length) err(w, `points는 ["핵심1", "핵심2"]처럼 하나 이상 있어야 합니다`);
  if (c.blank != null && !/\[[^\]]+\]/.test(c.blank)) err(w, `blank 문장에 [정답]이 없습니다`);
  if (c.blank == null) warn(w, `blank 문장이 없어 빈칸 문제에 안 나옵니다`);
  if (c.subject === "통합과학" && c.code && !std.some(s => s.code === c.code)) err(w, `code "${c.code}"가 standards.js에 없는 성취기준입니다`);
  const sj = subjects.find(s => s.name === c.subject);
  if (sj && sj.units && c.code && !sj.units.some(u => c.code.startsWith(u[0]))) err(w, `code "${c.code}"가 ${c.subject}의 어느 단원(${sj.units.map(u => u[0]).join(", ")})에도 맞지 않습니다`);
  if (c.blank && /\[\s*\||\|\s*\]|\|\|/.test(c.blank)) err(w, `blank의 [정답|다른 정답] 사이에 빈 칸이 있습니다`);
  for (const t of [c.term, ...(c.aliases || [])]) { if (words.has(t) && words.get(t) !== c.id) warn(w, `"${t}"는 "${words.get(t)}"에서도 쓰는 말이라 링크가 먼저 나온 쪽으로 갑니다`); else words.set(t, c.id); }
});
concepts.forEach((c, i) => (c.related || []).forEach(r => { if (!ids.has(r)) err(where("concepts", i), `related의 "${r}"라는 id가 없습니다`); }));

(data.keywords || []).forEach((k, i) => { if (!ids.has(k)) err(where("keywords", i), `인기 키워드 "${k}"라는 개념 id가 없습니다`); });
(data.essays || []).forEach((e, i) => {
  const w = where("essays", i);
  if (!e.question || !e.model) err(w, "question과 model(모범 답안)이 필요합니다");
  if (e.subject && !subjNames.has(e.subject)) err(w, `subject "${e.subject}"가 subjects.js에 없습니다`);
  if (!Array.isArray(e.rubric) || !e.rubric.length) err(w, "rubric(채점 요소)이 필요합니다");
  else e.rubric.forEach((r, j) => { if (!Array.isArray(r) || r.length !== 3 || !Array.isArray(r[1])) err(w, `rubric ${j + 1}번째는 ["요소 이름", ["핵심어"...], "빠졌을 때 피드백"] 모양이어야 합니다`); });
});
const exams = data.exams || [], exIds = new Set(exams.map(x => x.id));
exams.forEach((x, i) => { const w = where("exams", i);
  if (x.track && !["수능", "내신"].includes(x.track)) err(w, `track은 "수능" 또는 "내신"이어야 합니다`);
  if (x.track === "내신" && !subjNames.has(x.subject)) err(w, `내신 시험은 subjects.js에 있는 subject가 필요합니다`); });
(data.past || []).forEach((p, i) => {
  const w = where("past", i);
  if (!exIds.has(p.exam)) err(w, `exam "${p.exam}"가 exams 목록에 없습니다`);
  const ex = exams.find(x => x.id === p.exam);
  if (!Number.isInteger(p.no) || p.no < 1 || (ex && ex.count && p.no > ex.count)) err(w, `no(문항 번호)가 올바르지 않습니다`);
});
(data.generators || []).forEach((g, i) => {
  const w = where("generators", i);
  if (typeof g.make !== "function") { err(w, "make 함수가 없습니다"); return; }
  for (let t = 0; t < 50; t++) for (const lv of [1, 2]) {
    let p; try { p = g.make(lv); } catch (e) { err(w, `make(${lv}) 실행 중 오류: ${e.message}`); return; }
    if (!p || !Array.isArray(p.options) || !(p.answer >= 0 && p.answer < p.options.length)) { err(w, `make(${lv})의 options/answer가 맞지 않습니다`); return; }
    if (new Set(p.options).size !== p.options.length) { warn(w, `가끔 같은 선택지가 두 번 나옵니다`); break; }
  }
  if (g.concept && !ids.has(g.concept)) err(w, `concept "${g.concept}"라는 개념 id가 없습니다`);
});

// 성취기준 핵심 그림을 보여 줄 개념(figureFor): 실제 있는 통합과학 개념이고 그 성취기준 코드여야 함
std.forEach((s, i) => {
  if (s.figureFor === undefined) return;
  const w = where("standards", i);
  if (!Array.isArray(s.figureFor)) { err(w, "figureFor는 [\"개념id\", …] 목록이어야 합니다"); return; }
  for (const fid of s.figureFor) {
    const c = concepts.find(x => x.id === fid);
    if (!c) err(w, `figureFor의 "${fid}"는 없는 개념입니다`);
    else if (c.code !== s.code) err(w, `figureFor의 "${fid}"는 ${c.code} 개념이라 ${s.code} 그림에 넣을 수 없습니다`);
  }
});
console.log(`개념 ${concepts.length} · 성취기준 ${std.length} · 서술형 ${(data.essays || []).length} · 기출 해설 ${(data.past || []).length} · 생성기 ${(data.generators || []).length}`);
warns.forEach(m => console.log(m));
if (errors.length) { errors.forEach(m => console.log(m)); console.log(`\n고쳐야 할 곳 ${errors.length}개`); process.exit(1); }
console.log("콘텐츠 검사 통과 ✓");

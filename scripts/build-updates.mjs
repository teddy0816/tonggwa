// 변경 기록 자동 생성: main에 병합된 PR마다 무엇이 바뀌었는지 git 기록에서 뽑아
// site/content/site-updates.js 를 만든다. 배포할 때 GitHub Actions가 실행하므로 손으로 적을 필요가 없다.
// 직접 실행: node scripts/build-updates.mjs [저장할 경로]   (전체 기록이 필요: git fetch --unshallow)
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = path.resolve(process.argv[2] || path.join(repo, "site/content/site-updates.js"));
const LIMIT = 30;
const git = (...args) => execFileSync("git", args, { cwd: repo, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const tryGit = (...args) => { try { return git(...args); } catch { return null; } };

// 어느 시점(rev)의 콘텐츠 파일을 실행해서 개념·그림·서술형을 모은다
const cache = new Map();
function contentAt(rev) {
  if (cache.has(rev)) return cache.get(rev);
  const data = {};
  const Q25 = { add(key, items) { (data[key] ||= []).push(...(items || [])); } };
  const files = (tryGit("ls-tree", "--name-only", rev, "site/content/") || "").split("\n").filter(f => f.endsWith(".js") && !f.endsWith("site-updates.js"));
  for (const file of files) {
    const src = tryGit("show", `${rev}:${file}`);
    if (!src) continue;
    try { vm.runInNewContext(src, { Q25, window: { Q25 }, console: { log() {}, warn() {} } }, { timeout: 2000 }); } catch { /* 옛 형식 파일은 건너뜀 */ }
  }
  const sig = x => JSON.stringify(x, (k, v) => typeof v === "function" ? String(v) : v);
  const result = {
    concepts: new Map((data.concepts || []).map(c => [c.id, { term: c.term, code: c.code, sig: sig(c) }])),
    standardFigures: new Map([...(data.standardFigures || []), ...(data.coloredStandardFigures || [])].map(f => [f.code, sig(f)])),
    conceptFigures: new Map((data.figures || []).map(f => [f.id, sig(f)])),
    essays: new Set((data.essays || []).map(e => sig(e))),
  };
  cache.set(rev, result);
  return result;
}

const slug = process.env.GITHUB_REPOSITORY || ((tryGit("remote", "get-url", "origin") || "").match(/github\.com[:/](.+?\/.+?)(?:\.git)?\s*$/) || [])[1];
function prAuthor(n) {
  if (!slug) return "";
  try { return execFileSync("gh", ["api", `repos/${slug}/pulls/${n}`, "--jq", ".user.login"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 15000 }).trim(); }
  catch { return ""; }
}

const SEP = "\x1f", END = "\x1e";
const log = git("log", "--merges", "--first-parent", "-n", String(LIMIT), `--format=%H${SEP}%cI${SEP}%s${SEP}%b${END}`, "HEAD");
const updates = [];
for (const entry of log.split(END).map(s => s.trim()).filter(Boolean)) {
  const [hash, published, subject, body] = entry.split(SEP);
  const m = subject.match(/^Merge pull request #(\d+)/);
  if (!m) continue;
  const before = `${hash}^1`, after = hash;
  const title = (body || "").trim().split("\n")[0] || subject;
  // PR을 올린 GitHub 계정 (Claude Code 커밋은 작성자가 "Claude"로 남으므로 GitHub에서 가져옴, 안 되면 git 작성자)
  const author = prAuthor(m[1]) || (tryGit("log", "-1", "--format=%an", `${hash}^2`) || "").trim();
  const files = (tryGit("diff", "--name-only", before, after) || "").split("\n").filter(Boolean);

  const a = contentAt(before), b = contentAt(after);
  const concepts = [];
  for (const [id, c] of b.concepts) {
    const old = a.concepts.get(id);
    if (!old) concepts.push({ id, term: c.term, code: c.code, change: "추가" });
    else if (old.sig !== c.sig) concepts.push({ id, term: c.term, code: c.code, change: "수정" });
  }
  for (const [id, c] of a.concepts) if (!b.concepts.has(id)) concepts.push({ id, term: c.term, code: c.code, change: "삭제" });

  const figures = [];
  for (const [code, s] of b.standardFigures) if (a.standardFigures.get(code) !== s) figures.push(code);
  const conceptFigures = [...b.conceptFigures].filter(([id, s]) => a.conceptFigures.get(id) !== s).map(([id]) => id);
  const essays = [...b.essays].filter(s => !a.essays.has(s)).length;

  const kinds = [];
  if (files.some(f => f.startsWith("site/assets/") || f === "site/index.html")) kinds.push("기능");
  if (files.some(f => /^(AGENTS|CLAUDE|CONTENT_GUIDE|AI_GUIDE|README|PROGRESS)\.md$/.test(f) || f.startsWith("notes/"))) kinds.push("규칙·문서");
  if (files.some(f => f.startsWith(".github/") || f.startsWith("scripts/"))) kinds.push("검사·배포");

  updates.push({ pr: Number(m[1]), title, author, published, concepts, figures: figures.sort(), conceptFigures, essays, kinds });
}

const text = `// 자동 생성 파일: 배포할 때 scripts/build-updates.mjs가 git 기록에서 만든다. 손으로 고치지 않는다.
Q25.add('siteUpdates', ${JSON.stringify(updates, null, 1)});
`;
fs.writeFileSync(out, text);
console.log(`변경 기록 ${updates.length}건 → ${path.relative(repo, out)}`);

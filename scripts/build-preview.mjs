// site/ 폴더의 화면·디자인·콘텐츠를 HTML 파일 하나로 합칩니다.
// 배포할 때 자동으로 만들어져 사이트 주소/1q25-preview.html 로 올라갑니다(내려받아 더블클릭하면 그대로 열림).
// 직접 실행: node scripts/build-preview.mjs [저장할 경로]  (경로를 안 주면 저장소 맨 위에 1q25-preview.html)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const site = path.join(repo, "site");
const read = f => fs.readFileSync(path.join(site, f), "utf8");
const safe = js => js.replace(/<\/script/gi, "<\\/script");

let html = read("index.html");
html = html.replace(/<link rel="stylesheet" href="(assets\/[^"]+)">/g, (_, f) => `<style>\n${read(f)}\n</style>`);
html = html.replace(/<script src="((?:assets|content)\/[^"]+|config\.js)"><\/script>/g, (_, f) => `<script>\n/* ${f} */\n${safe(read(f))}\n</script>`);
html = html.replace("<head>", "<head>\n<!-- 자동 생성 파일입니다. 고치려면 site/ 폴더의 파일을 수정하세요. -->");

const out = path.resolve(process.argv[2] || path.join(repo, "1q25-preview.html"));
const before = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : "";
if (before !== html) { fs.writeFileSync(out, html); console.log(out + " 만듦"); }
else console.log(out + " 변경 없음");

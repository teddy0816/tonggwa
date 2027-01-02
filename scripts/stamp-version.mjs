// 배포할 때 index.html 안의 스크립트·스타일 주소 뒤에 ?v=<커밋>을 붙인다.
// 브라우저가 예전 파일을 기억하고 있어도 배포 직후 새 파일을 받게 해서, 새 HTML과 예전 JS가 섞이지 않게 한다.
// 직접 실행: node scripts/stamp-version.mjs site/index.html <버전>
import fs from "node:fs";

const [file = "site/index.html", version = process.env.GITHUB_SHA?.slice(0, 7) || String(Date.now())] = process.argv.slice(2);
const html = fs.readFileSync(file, "utf8");
const stamped = html.replace(/((?:src|href)=")((?:assets|content)\/[^"?#]+\.(?:js|css)|config\.js)(")/g, `$1$2?v=${version}$3`);
fs.writeFileSync(file, stamped);
const count = (stamped.match(new RegExp(`\\?v=${version}`, "g")) || []).length;
console.log(`${file}: ${count}개 주소에 ?v=${version}`);

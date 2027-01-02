// 변경 기록 화면(#updates): 팀이 병합된 PR마다 무엇이 바뀌었는지 사이트에서 바로 확인하는 곳.
// 데이터는 배포할 때 scripts/build-updates.mjs가 git 기록으로 만든다(site/content/site-updates.js).
// 앱 스크립트와 따로 돌아가므로 app.js가 브라우저에 오래 남아 있어도 표시된다.
(() => {
  const box = document.getElementById('siteUpdates');
  if (!box) return;
  const data = (window.Q25 && window.Q25.data) || {};
  const updates = (data.siteUpdates || []).slice().sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  const standards = data.standards || [];
  const stdName = code => (standards.find(s => s.code === code) || {}).title || code;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const when = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  const repo = 'https://github.com/teddy0816/tonggwa/pull/';

  if (!updates.length) {
    box.innerHTML = '<p class="mute">배포할 때 자동으로 채워집니다. (미리보기 파일이나 로컬에서는 비어 있을 수 있습니다)</p>';
    return;
  }

  const conceptLinks = (list, change) => {
    const items = list.filter(c => c.change === change);
    if (!items.length) return '';
    const links = items.map(c => change === '삭제'
      ? `<span class="gone">${esc(c.term)}</span>`
      : `<a href="#c-${esc(c.id)}">${esc(c.term)}</a>`).join('');
    return `<div class="upd-row"><span class="upd-tag upd-${change === '추가' ? 'add' : change === '수정' ? 'mod' : 'del'}">개념 ${change}</span><div class="upd-links">${links}</div></div>`;
  };

  box.innerHTML = updates.map(u => {
    const figures = u.figures || [];
    const figureRow = figures.length
      ? `<div class="upd-row"><span class="upd-tag upd-fig">핵심 그림</span><div class="upd-links">${figures.length > 6
          ? `<a href="#f-${esc(figures[0])}">${figures.length}개 바뀜 (핵심 그림에서 보기)</a>`
          : figures.map(code => `<a href="#f-${esc(code)}">${esc(code)} ${esc(stdName(code))}</a>`).join('')}</div></div>`
      : '';
    const conceptFigureRow = (u.conceptFigures || []).length
      ? `<div class="upd-row"><span class="upd-tag upd-fig">개념 삽화</span><div class="upd-links">${u.conceptFigures.map(id => `<a href="#c-${esc(id)}">${esc(id)}</a>`).join('')}</div></div>`
      : '';
    const essayRow = u.essays ? `<div class="upd-row"><span class="upd-tag upd-add">서술형</span><div class="upd-links"><a href="#essay">${u.essays}개 추가·수정</a></div></div>` : '';
    const kindRow = (u.kinds || []).length ? `<div class="upd-kinds">${u.kinds.map(k => `<span>${esc(k)} 변경</span>`).join('')}</div>` : '';
    return `<article class="upd">
      <header><time datetime="${esc(u.published)}">${esc(when.format(new Date(u.published)))}</time>
      <a class="upd-pr" href="${repo}${u.pr}" target="_blank" rel="noopener">#${u.pr}</a>
      <span class="upd-author">${esc(u.author)}</span></header>
      <h3>${esc(u.title)}</h3>
      ${conceptLinks(u.concepts || [], '추가')}${conceptLinks(u.concepts || [], '수정')}${conceptLinks(u.concepts || [], '삭제')}
      ${figureRow}${conceptFigureRow}${essayRow}${kindRow}
    </article>`;
  }).join('');
})();

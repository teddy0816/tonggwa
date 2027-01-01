// 앱 스크립트가 브라우저 캐시에 남아 있어도 최근 편집 내역을 표시합니다.
(() => {
  const section = document.getElementById('recentUpdates');
  const unitList = document.getElementById('recentUnitUpdates');
  const figureRow = document.getElementById('recentFigureUpdate');
  if (!section || !unitList || !figureRow) return;

  const { concepts = [], standards = [], unitUpdates = [], figureUpdates = [] } = window.Q25.data;
  const byId = id => concepts.find(concept => concept.id === id);
  const stdName = code => standards.find(standard => standard.code === code)?.title || '';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
  const seoulTime = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  const publishedTime = published => `<time datetime="${esc(published)}">${esc(seoulTime.format(new Date(published)))}</time>`;
  const newestFirst = (a, b) => Date.parse(b.published) - Date.parse(a.published);

  const unitGroups = unitUpdates.slice().sort(newestFirst).slice(0, 3).map(({ published, units }) => {
    const rows = units.map(({ code, concepts: conceptIds }) => {
      const title = stdName(code);
      const links = conceptIds.map(byId).filter(c => c && c.code === code).map(c =>
        `<a href="#c-${esc(c.id)}">${esc(c.term)}</a>`).join('');
      return title && links ? `<li><strong>${esc(title)}</strong><div class="recent-concepts">${links}</div></li>` : '';
    }).join('');
    return rows ? `<div class="recent-unit-group">${publishedTime(published)}<ul class="recent-unit-list">${rows}</ul></div>` : '';
  }).filter(Boolean);
  const [latest, ...earlier] = unitGroups;
  const archive = earlier.length ? `<details><summary>앞서 편집된 단원 보기</summary>${earlier.join('')}</details>` : '';
  unitList.innerHTML = (latest || '') + archive;

  const figure = figureUpdates.slice().sort(newestFirst).find(({ code }) => stdName(code));
  if (figure) {
    figureRow.innerHTML = `<strong>그림 업데이트</strong>${publishedTime(figure.published)}<a href="#f-${esc(figure.code)}">${esc(figure.label)}</a>`;
    figureRow.hidden = false;
  }
  section.hidden = !latest && !figure;
})();

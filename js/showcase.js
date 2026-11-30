import { editions } from './editions.js?v=407f23c4';
import { bindLangSwitch, getLang, t } from './i18n.js?v=407f23c4';

const shelf = document.querySelector('.shelf');
const filters = document.querySelector('.filters');
const reader = document.querySelector('#reader');
const previous = reader.querySelector('#prev');
const next = reader.querySelector('#next');
const collections = {all:'Все', city:'Город', practice:'Практики', studio:'Мастерская'};
let selected = 'all', reading, page;

function renderShelf() {
  const en = getLang() === 'en', lang = en ? 1 : 0;
  document.title = t('Витрина зинов') + ' — 10 minute zine';
  document.querySelector('.logo').href = en ? './' : 'ru/';
  document.querySelector('#contact').href = en ? 'contact.html' : 'ru/contact.html';
  filters.setAttribute('aria-label', t('Коллекции'));
  filters.innerHTML = Object.entries(collections).map(([id, label]) =>
    `<button data-filter="${id}" aria-pressed="${selected === id}">${t(label)}</button>`).join('');
  const visible = editions.filter(e => selected === 'all' || e.collection === selected);
  document.querySelector('#count').textContent = t('Изданий: {n}', {n:visible.length});
  shelf.innerHTML = visible.map(e => {
    const title = e.title[lang];
    return `<article data-edition="${e.id}">
      <button class="stage ${e.mat}${e.square ? ' square' : ''}" data-read aria-label="${t('Читать')}: ${title}"><img src="gallery/${e.id}/1.webp" alt=""></button>
      <div class="meta">${t(collections[e.collection])} · ${t(e.square ? 'Квадратный зин' : 'Зин из листа')} · ${t('8 страниц')}</div>
      <h3>${title}</h3><p>${e.desc[lang]}</p>
      <div class="actions"><button data-read>${t('Читать')} →</button><a href="editor.html?edition=${e.id}">${t('Открыть в редакторе')} ↗</a></div>
    </article>`;
  }).join('');
  document.querySelector('#close-reader').textContent = t('Закрыть') + ' ×';
  for (const [button,label] of [[previous,'Предыдущая страница'],[next,'Следующая страница']]) button.setAttribute('aria-label', t(label));
  document.querySelector('#close-reader').setAttribute('aria-label',t('Закрыть'));
}
function showPage(number) {
  page = Math.max(1, Math.min(8, number));
  const title = reading.title[getLang() === 'en' ? 1 : 0];
  reader.querySelector('#reader-title').textContent = title;
  const image = reader.querySelector('#page-image');
  image.alt = title + ' · ' + t('Страница {n}', {n:page});
  image.src = 'gallery/' + reading.id + '/' + page + '.webp';
  reader.querySelector('#position').textContent = page + ' / 8';
  previous.disabled = page === 1;
  next.disabled = page === 8;
}
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  selected = button.dataset.filter;
  renderShelf();
  filters.querySelector('[aria-pressed=true]').focus({preventScroll:true});
});
shelf.addEventListener('click', event => {
  const card = event.target.closest('[data-read]')?.closest('[data-edition]');
  if (!card) return;
  reading = editions.find(e => e.id === card.dataset.edition);
  showPage(1);
  reader.showModal();
});
previous.onclick = () => showPage(page - 1);
next.onclick = () => showPage(page + 1);
reader.querySelector('#close-reader').onclick = () => reader.close();
reader.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPage(page + (event.key === 'ArrowRight' ? 1 : -1));
});
bindLangSwitch(document.querySelector('.lang'), renderShelf);
renderShelf();

const reader = document.querySelector('#reader');
const previous = reader.querySelector('#prev');
const next = reader.querySelector('#next');
let edition, title, page;

function showPage(number) {
  page = Math.max(1, Math.min(8, number));
  const image = reader.querySelector('#page-image');
  image.alt = title + ', страница ' + page;
  image.src = 'gallery/' + edition + '/' + page + '.webp';
  reader.querySelector('#position').textContent = page + ' / 8';
  previous.disabled = page === 1;
  next.disabled = page === 8;
}
document.querySelector('.shelf').addEventListener('click', event => {
  const card = event.target.closest('[data-read]')?.closest('[data-edition]');
  if (!card) return;
  edition = card.dataset.edition;
  title = card.querySelector('h3').textContent;
  reader.querySelector('#reader-title').textContent = title;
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

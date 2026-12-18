const $ = selector => document.querySelector(selector);
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const imagePath = (game, kind) => `assets/images/${game.id}-${kind}.webp`;
function demo(game, fromCollection = false) {
  if (directPlay) return gamePath(game);
  return `play.html?game=${game.id}${fromCollection ? '&from=games' : ''}`;
}
const number = value => String(value).padStart(2, '0');
const cards = $('#cards');
const viewer = $('#viewer');
const savedView = directPlay && history.state?.catalog;
$('#return-tip').hidden = !directPlay;
let current = 0;

function screenshot(game) {
  $('#caption').textContent = game.title + ' — Gameplay';
  const photo = $('#viewer img');
  photo.src = imagePath(game, 'play');
  photo.alt = game.alt;
  viewer.showModal();
}

function feature(index) {
  current = (index + games.length) % games.length;
  const game = games[current];
  const cover = $('.cover');
  cover.srcset = imagePath(game, 'small') + ' 960w, ' + imagePath(game, 'cover') + ' 1920w';
  cover.src = imagePath(game, 'cover');
  $('#slide').innerHTML = `<h2>${game.title}</h2><p>${game.description}</p>`;
  $('#launch').href = demo(game);
  $('#launch').setAttribute('aria-label', 'Play Demo — ' + game.title);
  $('#current').textContent = number(current + 1);
  $('.track').style.setProperty('--position', (100 * (current+1) / games.length) + '%');
}
$('#total').textContent = number(games.length);
feature(Math.max(0, games.findIndex(game => game.id === savedView?.featured)));
$('#next').onclick = () => feature(current + 1);
$('#previous').onclick = () => feature(current - 1);
$('#preview').onclick = () => screenshot(games[current]);
$('.feature').onkeydown = e => {
  if (e.key === 'ArrowRight') feature(current + 1);
  if (e.key === 'ArrowLeft') feature(current - 1);
};
let origin;
$('.feature').onpointerdown = e => {
  if (e.isPrimary && e.pointerType === 'touch') origin = e.clientX;
};
$('.feature').onpointerup = e => {
  if (e.isPrimary && origin != null && Math.abs(e.clientX-origin) > 50)
    feature(current + (e.clientX < origin ? 1 : -1));
  origin = null;
};
$('.feature').onpointercancel = () => { origin = null; };

for (const game of games) {
  const card = document.createElement('article');
  card.id = game.id;
  card.innerHTML = `
    <button class="photo" aria-label="Enlarge ${game.title} screenshot">
      <img loading="lazy" width="1280" height="720" src="${imagePath(game, 'play')}" alt="${game.alt}">
      <span>${icon('expand')}</span>
    </button>
    <div class="details">
      <div class="meta"><span>Test ${game.test}</span>${game.genre}</div>
      <h3>${game.title}</h3>
      <p>${game.description}</p>
    </div>
    <div class="card-bottom">
      <div class="devices">${icon('desktop')}Desktop ${icon('mobile')}Mobile</div>
      <a class="demo" href="${demo(game, true)}" aria-label="Play Demo — ${game.title}">${icon('play')}Play Demo</a>
    </div>`;
  card.querySelector('.photo').onclick = () => screenshot(game);
  cards.append(card);
}
const toggles = document.querySelectorAll('.layout button');
function setLayout(list) {
  cards.classList.toggle('list', list);
  toggles.forEach((toggle, i) => toggle.setAttribute('aria-pressed', (i === 1) === list));
}
toggles.forEach((button, index) => button.onclick = () => setLayout(index === 1));
if (savedView?.list) setLayout(true);

if (directPlay) {
  // Keep native links and scroll restoration. Back may reload the catalog from scratch.
  document.addEventListener('click', event => {
    if (!event.target.closest('#launch, .demo')) return;
    const catalog = { featured: games[current].id, list: cards.classList.contains('list') };
    history.replaceState({ ...history.state, catalog }, '');
  });
}

const menu = $('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('nav').classList.toggle('open', open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('nav').classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
$('.about').onclick = () => $('#info').showModal();
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close();
  };
});
function highlight() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = bottom || $('#apps').getBoundingClientRect().top < innerHeight / 2 ? '#apps'
    : $('#games').getBoundingClientRect().top < innerHeight / 2 ? '#games' : '#home';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.hash === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);
highlight();

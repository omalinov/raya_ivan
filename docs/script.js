const header = document.querySelector('.site-header');
const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const compact = window.matchMedia('(width < 48rem)');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.hidden = compact.matches && !open;
}

function syncMenu() {
  menu.hidden = !compact.matches;
  setMenu(false);
}

menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') === 'false');
});

header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

header.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !compact.matches || menu.getAttribute('aria-expanded') !== 'true') return;

  setMenu(false);
  const target = document.querySelector(link.hash);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});

compact.addEventListener('change', syncMenu);
syncMenu();

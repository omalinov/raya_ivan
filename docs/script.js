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

const countdown = document.querySelector('[data-countdown-to]');
const weddingTime = Date.parse(countdown.dataset.countdownTo);
const days = countdown.querySelector('[data-days]');
const hours = countdown.querySelector('[data-hours]');
const minutes = countdown.querySelector('[data-minutes]');
const seconds = countdown.querySelector('[data-seconds]');

function updateCountdown() {
  const remaining = Math.ceil((weddingTime - Date.now()) / 1000);
  if (remaining <= 0 || !Number.isFinite(remaining)) {
    countdown.hidden = true;
    return;
  }

  days.textContent = String(Math.floor(remaining / 86400));
  hours.textContent = String(Math.floor(remaining / 3600) % 24).padStart(2, '0');
  minutes.textContent = String(Math.floor(remaining / 60) % 60).padStart(2, '0');
  seconds.textContent = String(remaining % 60).padStart(2, '0');
  countdown.hidden = false;
  window.setTimeout(updateCountdown, 1000 - (Date.now() % 1000));
}

updateCountdown();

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

function playInvitation() {
  const root = document.documentElement;
  if (!root.classList.contains('invitation-pending')) return;

  const cover = document.querySelector('.invitation-cover');
  const listeners = new AbortController();
  const options = { signal: listeners.signal };

  function finish() {
    root.classList.remove('invitation-pending', 'invitation-running');
    listeners.abort();
  }

  if (window.scrollY > 0) {
    finish();
    return;
  }

  cover.addEventListener('animationend', (event) => {
    if (event.target === cover && event.animationName === 'invitation-complete') finish();
  }, options);
  cover.addEventListener('pointerdown', finish, options);
  document.addEventListener('focusin', finish, options);
  window.addEventListener('scroll', finish, { ...options, passive: true });
  // Mobile browser chrome can change the viewport during the opening.
  window.addEventListener('resize', alignLettering, options);
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', finish, options);

  // Match the printed lettering to its final position on the page.
  const card = cover.querySelector('.envelope-card');
  const title = document.querySelector('#hero-title');
  const date = document.querySelector('.hero-date');
  const cardTitle = card.querySelector('.card-title');
  const cardDate = card.querySelector('.card-date');
  cardTitle.innerHTML = title.innerHTML;
  cardDate.textContent = date.textContent;

  function alignLettering() {
    if (listeners.signal.aborted) return;
    const center = cover.clientHeight / 2;
    for (const [print, target, size] of [[cardTitle, title, .12], [cardDate, date, .055]]) {
      const rect = target.getBoundingClientRect();
      print.style.setProperty('--page-y', `${rect.top + rect.height / 2 - center}px`);
      print.style.setProperty('--print-scale', card.clientWidth * size / parseFloat(getComputedStyle(target).fontSize));
    }
  }

  alignLettering();
  document.fonts.ready.then(alignLettering);
  root.classList.replace('invitation-pending', 'invitation-running');
}

playInvitation();

const timeline = document.querySelector('.timeline');
const timelineMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

function updateTimeline() {
  // The line and each marker share the same fill edge at mid-screen.
  const midpoint = window.innerHeight / 2;
  const rows = [timeline, ...timeline.children];
  const positions = rows.map(row => row.getBoundingClientRect());
  rows.forEach((row, index) => {
    const { top, height } = positions[index];
    const fill = Math.max(0, Math.min(height, midpoint - top));
    const value = `${fill}px`;
    if (row.style.getPropertyValue('--fill') !== value) {
      row.style.setProperty('--fill', value);
    }
  });
}

function syncTimelineMotion() {
  timeline.toggleAttribute('data-progress', timelineMotion.matches);
  if (timelineMotion.matches) {
    updateTimeline();
    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
  } else {
    window.removeEventListener('scroll', updateTimeline);
    window.removeEventListener('resize', updateTimeline);
  }
}

timelineMotion.addEventListener('change', syncTimelineMotion);
window.addEventListener('load', syncTimelineMotion);
syncTimelineMotion();

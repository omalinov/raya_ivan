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
const countdownFields = countdown.querySelectorAll('[data-days], [data-hours], [data-minutes], [data-seconds]');
let countdownTimer;
let countdownNear = true;

function updateCountdown() {
  const remaining = Math.ceil((weddingTime - Date.now()) / 1000);
  if (remaining <= 0 || !Number.isFinite(remaining)) {
    countdown.hidden = true;
    return;
  }

  const values = [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24,
    Math.floor(remaining / 60) % 60, remaining % 60];
  countdownFields.forEach((field, index) => {
    const value = String(values[index]).padStart(index ? 2 : 1, '0');
    if (field.textContent !== value) field.textContent = value;
  });
  if (countdown.hidden) countdown.hidden = false;
  countdownTimer = window.setTimeout(updateCountdown, 1000 - (Date.now() % 1000));
}

function syncCountdown() {
  clearTimeout(countdownTimer);
  if (countdownNear && !document.hidden) updateCountdown();
}

// Reserve the countdown's space before measuring the opening animation.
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
    const width = card.clientWidth;
    const measurements = [];
    for (const [print, target, size] of [[cardTitle, title, .12], [cardDate, date, .055]]) {
      const rect = target.getBoundingClientRect();
      measurements.push([print, rect.top + rect.height / 2 - center, width * size / parseFloat(getComputedStyle(target).fontSize)]);
    }
    for (const [print, offset, scale] of measurements) {
      print.style.setProperty('--page-y', `${offset}px`);
      print.style.setProperty('--print-scale', scale);
    }
  }

  alignLettering();
  document.fonts.ready.then(alignLettering);
  root.classList.replace('invitation-pending', 'invitation-running');
}

playInvitation();

const timeline = document.querySelector('.timeline');
const timelineMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');

const timelineRows = [timeline, ...timeline.children];
let timelineNear = !('IntersectionObserver' in window);

function updateTimeline() {
  // Read geometry together, then paint only the markers that changed.
  const midpoint = window.innerHeight / 2;
  const positions = timelineRows.map(row => row.getBoundingClientRect());
  timelineRows.forEach((row, index) => {
    const { top, height } = positions[index];
    const value = `${Math.max(0, Math.min(height, midpoint - top))}px`;
    if (row.style.getPropertyValue('--fill') !== value) {
      row.style.setProperty('--fill', value);
    }
  });
}

function syncTimelineMotion() {
  timeline.toggleAttribute('data-progress', timelineMotion.matches);
  if (timelineNear && timelineMotion.matches) {
    updateTimeline();
    window.addEventListener('scroll', updateTimeline, { passive: true });
    window.addEventListener('resize', updateTimeline);
  } else {
    window.removeEventListener('scroll', updateTimeline);
    window.removeEventListener('resize', updateTimeline);
  }
}

timelineMotion.addEventListener('change', syncTimelineMotion);
document.addEventListener('visibilitychange', syncCountdown);
syncTimelineMotion();

// Resume just before either section comes back into view.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === countdown) {
        countdownNear = entry.isIntersecting;
        syncCountdown();
      } else {
        timelineNear = entry.isIntersecting;
        syncTimelineMotion();
      }
    }
  }, { rootMargin: '200px 0px' });
  observer.observe(countdown);
  observer.observe(timeline);
}

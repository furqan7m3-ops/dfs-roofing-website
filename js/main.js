// DPS Roofing — homepage interactions
document.documentElement.classList.remove('no-js');

// Sticky header shadow
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const menu = document.getElementById('mobileMenu');
const openBtn = document.getElementById('menuOpen');
const closeBtn = document.getElementById('menuClose');
const setMenu = (open) => {
  menu.classList.toggle('is-open', open);
  menu.setAttribute('aria-hidden', String(!open));
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
openBtn.addEventListener('click', () => setMenu(true));
closeBtn.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Reveal on scroll + count-up stats
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const countUp = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (!target || reduceMotion) return;
  const start = performance.now();
  const dur = 1200;
  const tick = (t) => {
    const p = Math.min((t - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

// Quote form: simple client-side validation (no backend wired yet)
const form = document.getElementById('quoteForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  const check = (id, test) => {
    const input = document.getElementById(id);
    const ok = test(input.value.trim());
    input.closest('.field').classList.toggle('has-error', !ok);
    if (!ok && valid) input.focus();
    valid = valid && ok;
  };
  check('q-name', (v) => v.length > 1);
  check('q-phone', (v) => v.replace(/\D/g, '').length >= 7);
  check('q-service', (v) => v !== '');
  if (valid) form.closest('.quote-card').classList.add('is-sent');
});
form.querySelectorAll('input, select').forEach((el) =>
  el.addEventListener('input', () => el.closest('.field').classList.remove('has-error'))
);

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// DPS Roofing — page interactions
document.documentElement.classList.remove('no-js');

// Header divider once the page scrolls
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
  if (open) closeBtn.focus();
};
openBtn.addEventListener('click', () => setMenu(true));
closeBtn.addEventListener('click', () => { setMenu(false); openBtn.focus(); });
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); });

// Gentle reveal on scroll
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

// Stats count-up: runs once when the strip scrolls into view
const stats = document.querySelector('.stats');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (stats && 'IntersectionObserver' in window && !reduceMotion) {
  const nums = stats.querySelectorAll('[data-count]');
  const fmt = (el, v) => {
    const d = Number(el.dataset.decimals || 0);
    el.textContent = v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) + (el.dataset.suffix || '');
  };
  // Expo ease-out: fast start, gentle settle
  const ease = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  nums.forEach((el) => {
    el.setAttribute('aria-label', el.textContent); // screen readers get the final value, not every tick
    fmt(el, 0);
  });

  const statsIO = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    statsIO.disconnect();
    nums.forEach((el, i) => {
      const target = Number(el.dataset.count);
      const duration = 1800;
      const delay = i * 120;
      let start = null;
      let done = false;
      const finish = () => { if (done) return; done = true; fmt(el, target); el.classList.add('is-done'); };
      const tick = (now) => {
        if (done) return;
        if (start === null) start = now + delay;
        const t = Math.min(Math.max((now - start) / duration, 0), 1);
        if (t >= 1) return finish();
        fmt(el, target * ease(t));
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      // Safety net: if frames are throttled (background tab), still land on the exact value
      setTimeout(finish, delay + duration + 300);
    });
  }, { threshold: 0.4 });
  statsIO.observe(stats);
}

// Quote form: client-side validation (no backend wired yet)
const form = document.getElementById('quoteForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstInvalid = null;
  const check = (id, test) => {
    const input = document.getElementById(id);
    const ok = test(input.value.trim());
    input.closest('.field').classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    if (!ok && !firstInvalid) firstInvalid = input;
  };
  check('q-name', (v) => v.length > 1);
  check('q-phone', (v) => v.replace(/\D/g, '').length >= 7);
  check('q-service', (v) => v !== '');
  if (firstInvalid) { firstInvalid.focus(); return; }

  const wrap = form.closest('.contact__form');
  wrap.classList.add('is-sent');
  wrap.querySelector('.form-success').focus();
});
form.querySelectorAll('input, select').forEach((el) =>
  el.addEventListener('input', () => el.closest('.field').classList.remove('has-error'))
);

document.getElementById('year').textContent = new Date().getFullYear();

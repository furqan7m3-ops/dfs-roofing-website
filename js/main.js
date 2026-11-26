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

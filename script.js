/* ============ SVG ICONS ============ */
const chevronIcon = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

/* ============ DYNAMIC RENDERERS (translation-aware) ============ */
window.renderDynamic = function (dict) {
  // Niches
  const niches = document.querySelector('.niches');
  if (niches) {
    niches.innerHTML = dict.nichesList.map(n => `<div class="niche">${n}</div>`).join('');
  }

  // When-cards
  const when = document.getElementById('when-cards');
  if (when) {
    when.innerHTML = dict.whenCards.map(c => `
      <div class="card">
        <h3>${c.title}</h3>
        <p class="muted mt-3">${c.text}</p>
      </div>`).join('');
  }

  // Steps
  const steps = document.getElementById('steps-grid');
  if (steps) {
    steps.innerHTML = dict.steps.map(s => `
      <div class="step">
        <div class="step-num">${s.n}</div>
        <h3>${s.title}</h3>
        <p class="muted mt-3">${s.text}</p>
      </div>`).join('');
  }

  // Countries
  const countries = document.getElementById('countries');
  if (countries) {
    countries.innerHTML = dict.countries.map(([flag, name]) => `
      <div class="country"><span class="flag">${flag}</span><span>${name}</span></div>`).join('');
  }

  // Why us
  const why = document.getElementById('why-grid');
  if (why) {
    why.innerHTML = dict.whyUs.map(w => `
      <div class="why-card">
        <h3>${w.title}</h3>
        <p class="muted mt-3">${w.text}</p>
      </div>`).join('');
  }

  // FAQ
  const list = document.getElementById('faq-list');
  if (list) {
    list.innerHTML = dict.faqs.map(f => `
      <div class="faq-item">
        <button class="faq-q">
          <span>${f.q}</span>
          ${chevronIcon}
        </button>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>`).join('');

    list.querySelectorAll('.faq-item').forEach(item => {
      item.querySelector('.faq-q').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        list.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });
  }
};

/* ============ FORM ============ */
function bindForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log('Form submitted:', data);
    const lang = document.documentElement.lang || 'ru';
    alert(window.I18N[lang].contact.successAlert);
    form.reset();
  });
}

/* ============ MOBILE MENU ============ */
function initMobileMenu() {
  const burger  = document.getElementById('burger');
  const menu    = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');
  const closeBtn = document.getElementById('mobile-close');
  if (!burger || !menu || !overlay) return;

  function openMenu() {
    menu.classList.add('is-open'); overlay.classList.add('is-open');
    overlay.hidden = false; burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
  }
  function closeMenu() {
    menu.classList.remove('is-open'); overlay.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    setTimeout(() => { if (!menu.classList.contains('is-open')) overlay.hidden = true; }, 300);
  }
  burger.addEventListener('click', () => menu.classList.contains('is-open') ? closeMenu() : openMenu());
  closeBtn?.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
  });
}

/* ============ SCROLL REVEAL ============ */
function initScrollReveal() {
  const targets = document.querySelectorAll('section, .hero, .footer-inner');
  targets.forEach(el => el.classList.add('reveal'));
  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries, o) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        o.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  targets.forEach(el => obs.observe(el));
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  // i18n.js already called renderDynamic via applyTranslations on load
  bindForm();
  initMobileMenu();
  initScrollReveal();
  document.getElementById('year').textContent = new Date().getFullYear();
});

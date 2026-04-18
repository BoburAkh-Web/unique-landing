/* ============ DATA ============ */
const niches = ["SaaS", "iGaming", "Казино", "Крипто", "Право",
                "Финтех", "E-commerce", "Travel", "Health", "Авто"];

const whenCards = [
  { title: "Сайт не растёт, несмотря на качественный контент", text: "Если вы регулярно публикуете экспертные материалы, но трафик стоит на месте, крауд-ссылки помогут усилить авторитет домена." },
  { title: "Нужно повысить доверие к бренду", text: "Когда пользователи видят упоминания вашего проекта на форумах и в комьюнити, уровень доверия растёт." },
  { title: "Запуск нового сайта или раздела", text: "На старте ресурсу не хватает ссылочной массы для видимости. Крауд-ссылки дают первый импульс." },
  { title: "Нужна безопасная настройка линк-профиля", text: "Крауд-ссылки выглядят максимально естественно для поисковых систем без риска фильтров." },
  { title: "Продвигаются НЧ и СЧ ключевые запросы", text: "Для низкочастотных и среднечастотных запросов крауд-ссылки работают особенно эффективно." },
  { title: "Снижение эффективности других SEO-инструментов", text: "Если классические методы оптимизации уже не дают результата, стоит подключить крауд-ссылки." },
];

const steps = [
  { n: "01", title: "География и ниши, с которыми мы работаем", text: "Мы работаем с такими GEO как Норвегия, США, Венгрия, Чехия, Таиланд, Швейцария и другими. Крауд-маркетинг создаётся для разных ниш: финансы, образование, медицина, e-commerce, IT и туризм." },
  { n: "02", title: "Написание нативных комментариев с контекстом", text: "Каждый отзыв или совет пользователя — это не реклама, а естественная часть дискуссии. Мы формируем тексты, которые передают реальный опыт пользователей и выглядят убедительно." },
  { n: "03", title: "Контроль релевантности и анкоров", text: "Мы внимательно составляем анкор-лист, подбирая формулировки, которые соответствуют теме обсуждения. Это обеспечивает тематичность и поддерживает ключевые слова без риска." },
  { n: "04", title: "Отчётность и проверка активности ссылок", text: "После завершения этапа размещения клиент получает подробные отчёты с аналитикой и проверкой активности каждой крауд-ссылки." },
];

const countries = [
  ["🇺🇸", "США"], ["🇬🇧", "Великобритания"], ["🇩🇪", "Германия"],
  ["🇦🇺", "Австралия"], ["🇪🇸", "Испания"], ["🇨🇦", "Канада"],
  ["🇺🇦", "Украина"], ["🇰🇿", "Казахстан"], ["🇵🇱", "Польша"], ["🇮🇳", "Индия"],
];

const whyUs = [
  { title: "Реальные пользователи, а не «мёртвые форумы»", text: "Мы никогда не используем неактивные ресурсы. Наши доноры — это живые сообщества." },
  { title: "Опыт команды SEO-специалистов", text: "Проектами занимаются практикующие специалисты, которые понимают принципы оптимизации." },
  { title: "Тематический подбор доноров", text: "Мы размещаем ссылки только на форумах, где аудитория соответствует вашей тематике." },
  { title: "Гарантия качества", text: "Если ссылка будет удалена или страница исчезнет из индекса, мы бесплатно заменим её или вернём средства." },
];

const faqs = [
  { q: "Что такое крауд-маркетинг и чем он отличается от обычных ссылок?", a: "Крауд-маркетинг — это размещение естественных упоминаний вашего бренда на форумах и в обсуждениях, где находится целевая аудитория. В отличие от обычных ссылок, крауд-ссылки выглядят как часть живой дискуссии." },
  { q: "Безопасны ли крауд-ссылки для моего сайта?", a: "Да. Ссылки размещаются вручную, на тематических активных площадках, с правильными анкорами. Это полностью соответствует рекомендациям поисковых систем." },
  { q: "Сколько времени нужно, чтобы увидеть результат?", a: "Первые улучшения трафика и поведенческих факторов заметны через 4–6 недель. Стабильный рост позиций — обычно через 2–3 месяца." },
  { q: "Какие гарантии вы даёте?", a: "Если ссылка будет удалена или страница выпадет из индекса в течение гарантийного срока, мы бесплатно заменим её или вернём стоимость." },
  { q: "В каких нишах вы работаете?", a: "Мы работаем в 50+ нишах: SaaS, iGaming, крипто, финансы, e-commerce, медицина, право, образование, туризм, IT и многих других." },
  { q: "Как происходит отчётность?", a: "После каждого этапа размещения вы получаете детальный отчёт с URL ссылок, скриншотами, анкорами и аналитикой." },
];

/* ============ SVG ICONS ============ */
const targetIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>';
const linkIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
const chevronIcon = '<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

/* ============ RENDER HELPERS ============ */
function renderNiches() {
  const html = niches.map(n => `
    <div class="niche">
      <div class="niche-icon">${targetIcon}</div>
      <span class="niche-name">${n}</span>
    </div>`).join('');
  document.querySelector('.niches').innerHTML = html;
}

function renderWhenCards() {
  const html = whenCards.map(c => `
    <div class="when-card">
      <div class="title-bar"><h3>${c.title}</h3></div>
      <p>${c.text}</p>
    </div>`).join('');
  document.getElementById('when-cards').innerHTML = html;
}

function renderSteps() {
  const html = steps.map(s => `
    <div class="step">
      <span class="step-num">${s.n}</span>
      <h3>${s.title}</h3>
      <p>${s.text}</p>
    </div>`).join('');
  document.getElementById('steps-grid').innerHTML = html;
}

function renderCountries() {
  const html = countries.map(([flag, name]) => `
    <div class="country"><span class="flag">${flag}</span> ${name}</div>`).join('');
  document.getElementById('countries').innerHTML = html;
}

function renderWhyUs() {
  const html = whyUs.map(w => `
    <div class="why-card">
      <div class="why-icon">${linkIcon}</div>
      <h3>${w.title}</h3>
      <p>${w.text}</p>
    </div>`).join('');
  document.getElementById('why-grid').innerHTML = html;
}

function renderFAQ() {
  const html = faqs.map((f, i) => `
    <div class="faq-item ${i === 0 ? 'open' : ''}" data-index="${i}">
      <button class="faq-q" type="button">
        <span>${f.q}</span>
        ${chevronIcon}
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>`).join('');
  const list = document.getElementById('faq-list');
  list.innerHTML = html;

  // Accordion behavior
  list.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      list.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

function bindForm() {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log('Form submitted:', data);
    alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
    form.reset();
  });
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded', () => {
  renderNiches();
  renderWhenCards();
  renderSteps();
  renderCountries();
  renderWhyUs();
  renderFAQ();
  bindForm();
  document.getElementById('year').textContent = new Date().getFullYear();
});

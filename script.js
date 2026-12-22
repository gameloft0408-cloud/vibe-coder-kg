/* =========================================================
   vibe_coder.kg landing — script.js
   1) Конфигурация (номер, Telegram)
   2) Тил которгуч KG / RU
   3) Мобилдик меню
   4) Портфолио сцендери (скроллго жараша кыймыл)
   5) Форма: валидация + «Рахмат» + WhatsApp
   6) Статистика
   ========================================================= */

/* ---------- 0. КООПСУЗДУК ---------- */
/* Clickjacking: башка сайттын iframe'инин ичинде ачылса, баракчаны жашырабыз (толук коргоо — frame-ancestors баш, _headers) */
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location.href = window.self.location.href; } catch (e) { /* cross-origin: жашыруу жетиштүү */ }
}

/* Колдонуучу киргизген текстти тазалайбыз: башкаруучу белгилер жана ашыкча боштуктар алынат, узундугу чектелет */
const clean = (v, max) => String(v).replace(/[\u0000-\u001F\u007F<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/* ---------- 1. КОНФИГУРАЦИЯ ---------- */
const CONFIG = {
  whatsapp: '996700516888',   // халкаралык формат, "+" жок
  telegramUser: 'N1kto01',    // Telegram username ('@' жок). Бош болсо, Telegram көрүнбөйт
  collectUrl: 'https://script.google.com/macros/s/AKfycbwLj3zee8LQfD3JA0alG_9ttWYliCSgEbwDnIrIeHFXfaCWlC-hNIZFQAndLeC4QB9-/exec',             // Google Apps Script Web App URL (заявкалар базасы + статистика). Бош болсо — өчүк. README.md → "Заявкалар базасы"
  siteKey: 'vc-kg-2026'       // backend/Code.gs ичиндеги SITE_KEY менен бирдей болушу керек (жашыруун эмес, жөн гана таштанды чыпкалоо)
};

/* ---------- 2. ТИЛДЕР ----------
   Кыргызча текст index.html ичинде жазылган (баштапкы тил, SEO үчүн).
   Төмөндө орусча котормолор. Ачкыч = data-i18n атрибуту. */
const RU = {
  'nav.services': 'Услуги',
  'nav.course': 'Курс',
  'nav.works': 'Портфолио',
  'nav.pricing': 'Цены',
  'nav.contact': 'Контакты',
  'hero.title': 'Мои<br>работы',
  'hero.sub': 'Ресторан, магазин одежды, учебный центр, врачи и производство газоблока. Все пять проектов можно открыть и попробовать прямо сейчас.',
  'hero.cta': 'Смотреть работы',
  'hero.wa': 'Написать в WhatsApp',
  'w.open': 'Открыть сайт',
  'w.same': 'Мне нужен такой же',
  'w.ali.what': 'Ресторан в Оше',
  'w.ali.desc': 'Гость выбирает блюда в меню, складывает в корзину и указывает адрес. Готовый заказ приходит ресторану в WhatsApp.',
  'w.ali.f1': '<b>228</b> блюд и напитков',
  'w.ali.f2': '<b>20</b> категорий и поиск',
  'w.ali.f3': '<b>2</b> языка: кыргызский, русский',
  'w.ali.r1': 'Заказы с сайта',
  'w.ali.r2': 'Срок',
  'w.ali.r3': '1,5 месяца',
  'w.abad.what': 'Магазин одежды в Оше',
  'w.abad.desc': 'Покупатель открывает вещь, выбирает размер и цвет. Продавцу всё приходит одним списком в WhatsApp.',
  'w.abad.f1': '<b>20</b> вещей и аксессуаров',
  'w.abad.f2': '<b>4</b> магазина с адресами на карте',
  'w.abad.f3': '<b>2</b> языка, светлая и тёмная тема',
  'w.sabak.what': 'CRM для учебных центров',
  'w.sabak.desc': 'Оплаты, посещаемость, расписание и зарплаты учителей в одном месте. Каждый день директор начинает с готового отчёта.',
  'w.sabak.f1': '<b>200+</b> студентов в центре My Academy',
  'w.sabak.f2': '<b>6</b> ролей: от директора до родителя',
  'w.sabak.f3': '<b>4</b> языка интерфейса',
  'w.sabak.d1': 'Отчёт у директора в Telegram',
  'w.sabak.d2': 'Замена учителя, все получили уведомление',
  'w.sabak.d3': 'AI собрал тест по теме',
  'w.sabak.d4': 'Родители получили отчёт',
  'w.med.what': 'Система-помощник для врачей',
  'w.med.desc': 'Врач говорит с пациентом, а система замечает опасные признаки и сразу предупреждает. Диагноз и решение остаются за врачом.',
  'w.med.f1': '<b>Сразу</b> предупреждает, ещё до конца фразы',
  'w.med.f2': '<b>Не хранит</b> текст консультации',
  'w.med.f3': '<b>2</b> языка: кыргызский, русский',
  'w.med.a1': 'Критично',
  'w.med.a2': 'Внезапная сильная головная боль. Исключить субарахноидальное кровоизлияние.',
  'w.med.note': 'Вход в систему по логину врача.',
  'w.gaza.what': 'Производство газоблока в Бухаре, Узбекистан',
  'w.gaza.desc': 'Покупатель вводит площадь дома, и сайт сам считает, сколько нужно блоков. Затем блоки кладут в корзину и оставляют заявку.',
  'w.gaza.f1': '<b>1 560</b> блоков: расчёт для дома 120 м²',
  'w.gaza.f2': '<b>3</b> языка: узбекский, русский, английский',
  'w.gaza.f3': '<b>2</b> темы: светлая и тёмная',
  'srv.sub': 'Выберите то, что нужно вашему бизнесу',
  'srv.cta': 'Уточнить стоимость',
  'srv.ex': 'Пример:',
  'srv.1.t': 'AI-чат-бот',
  'srv.1.d': '<b class="text-white">Чат-бот</b> — программа, которая отвечает клиентам вместо вас. Работает в Instagram, WhatsApp и Telegram днём и ночью.',
  'srv.1.x': 'Кофейне в 2 часа ночи пишут «сколько стоит капучино?». Бот сразу называет цену и принимает заказ. Вы в это время спите.',
  'srv.1.n': 'Простой бот с готовыми ответами — дешевле. Бот, который сам думает над ответом, — дороже.',
  'srv.2.t': 'Список заявок (CRM)',
  'srv.2.d': '<b class="text-white">CRM</b> — это «электронная тетрадь» ваших клиентов. Кто написал, кто оплатил, кому позвонить — всё в одном месте.',
  'srv.2.x': 'Человек оставил заявку через рекламу. Она сама попадает в тетрадь, а ему в WhatsApp приходит «Мы получили вашу заявку». Копировать вручную не нужно.',
  'srv.2.n': 'Зависит от того, сколько программ нужно связать между собой.',
  'srv.3.t': 'Сайт и лендинг',
  'srv.3.d': '<b class="text-white">Лендинг</b> — сайт из одной страницы. На нём написано, что вы продаёте, а клиент пишет вам одной кнопкой. Срок: 2–3 дня.',
  'srv.3.x': 'Вы открыли новый ресторан. За три дня готов сайт с меню, фото и кнопкой «Забронировать стол».',
  'srv.3.n': 'Одна страница — дешевле. Много страниц и анимация — дороже.',
  'srv.4.t': 'Приложение для вашего дела',
  'srv.4.d': 'Отдельная программа для работы внутри вашей компании. Открывается и на телефоне, и на компьютере, заменяет бумаги и Excel. Срок: 1–2 недели.',
  'srv.4.x': 'В транспортной компании водитель нажимает на телефоне «доставил», и вы сразу это видите. Звонки и бумаги не нужны.',
  'srv.4.n': 'Если заказать у программиста — от $5 000. Здесь дешевле и быстрее.',
  'srv.done': 'Готовая работа:',
  'st.1.t': 'Разговор',
  'st.1.d': 'Пишете в WhatsApp и рассказываете, что нужно.',
  'st.2.t': 'Цена',
  'st.2.d': 'Каждый этап и цену согласуем заранее.',
  'st.3.t': 'Работа',
  'st.3.d': 'Прототип увидите быстро, правки вносим оперативно.',
  'st.4.t': 'Сдача',
  'st.4.d': 'Полная оплата, когда принимаете проект. Поддержка есть и после.',
  'crs.title': 'Курс по vibe coding',
  'crs.sub': 'Научитесь создавать сайты, чат-ботов и автоматизации с помощью AI',
  'crs.fmt': 'Формат',
  'crs.start': 'Старт',
  'crs.start.v': 'Скоро',
  'crs.fmt.v': 'Видеоуроки, Telegram-чат, Zoom',
  'crs.prog': 'Программа',
  'm.1': 'Концепция vibe coding и работа с AI (ChatGPT, Claude): промпты',
  'm.2': 'Базовые уроки по Tilda и ManyChat',
  'm.3': 'Алгоритмы сборки простых проектов',
  'm.4': 'Углублённые модули по Make.com, Webflow, Bubble (Стандарт и VIP)',
  'm.5': 'Поиск клиентов, фриланс-биржи и продажа услуг (Стандарт и VIP)',
  'm.6': 'VIP: реальный проект клиента вместе с автором',
  'pr.title': 'Тарифы курса',
  't.badge': 'Основной тариф',
  't.cta': 'Записаться заранее',
  't.b.n': 'Базовый',
  't.b.s': '«Самостоятельно»',
  't.b.a': 'Для студентов и новичков',
  't.b.f1': 'Концепция vibe coding, промпты для работы с AI (ChatGPT, Claude)',
  't.b.f2': 'Видеоуроки по Tilda и ManyChat',
  't.b.f3': 'Алгоритмы сборки простых проектов',
  't.b.f4': 'Нет куратора и проверки домашних заданий',
  't.s.n': 'Стандарт',
  't.s.s': '«С куратором»',
  't.s.a': 'Для тех, кто хочет полностью освоить новую профессию и зарабатывать',
  't.s.f1': 'Все уроки базового тарифа',
  't.s.f2': 'Углублённые модули по Make.com, Webflow, Bubble',
  't.s.f3': 'Модуль о поиске клиентов, фриланс-биржах и продаже услуг',
  't.s.f4': 'Куратор проверяет домашние задания',
  't.s.f5': 'Закрытый Telegram-чат (комьюнити)',
  't.s.f6': 'Еженедельные сессии вопросов и ответов с автором в Zoom',
  't.v.n': 'Премиум VIP',
  't.v.s': '«Менторство»',
  't.v.a': 'Для готовых предпринимателей и тех, кто планирует открыть своё IT-агентство',
  't.v.f1': 'Все возможности тарифа «Стандарт»',
  't.v.f2': 'Индивидуальные консультации (1-on-1) с автором в Zoom',
  't.v.f3': 'Реальный проект клиента вместе с автором',
  't.v.f4': 'Помощь в поиске первого коммерческого заказа',
  't.v.f5': 'Мастермайнд по договорам, юридическим вопросам и продажам high-ticket',
  't.v.f6': 'Офлайн-встречи в Бишкеке',
  'faq.title': 'Частые вопросы',
  'faq.1.q': 'Для кого этот курс?',
  'faq.1.a': 'Для тех, кто хочет зарабатывать дополнительно; для тех, кто никогда не писал код, но хочет делать сайты; для тех, у кого есть 2 свободных часа в день; и для тех, у кого есть компьютер.',
  'faq.2.q': 'За какое время будет готова работа?',
  'faq.2.a': 'Быстрый лендинг — за 2–3 дня, внутреннее приложение — за 1–2 недели. Точные сроки обсудим в WhatsApp и согласуем заранее.',
  'faq.3.q': 'Как проходит оплата?',
  'faq.3.a': 'За услуги вносится предоплата (залог), а полная оплата — когда вы принимаете готовый проект. Курс оплачивается заранее.',
  'faq.4.q': 'Есть ли поддержка после сдачи работы?',
  'faq.4.a': 'Да, поддержка после сдачи работы, конечно, есть. Формат поддержки зависит от вида покупки: услуги или курса.',
  'faq.5.q': 'Как начать?',
  'faq.5.a': 'Напишите в WhatsApp — ответим на вопросы и предложим следующий шаг.',
  'ct.title': 'Шестая работа может быть вашей',
  'ct.sub': 'Заполните форму, и готовое сообщение откроется в WhatsApp. Останется отправить его.',
  'ct.direct': 'Или напишите напрямую:',
  'ct.name': 'Ваше имя',
  'ct.namePh': 'Например, Айбек',
  'ct.phone': 'Телефон',
  'ct.topic': 'Что вас интересует?',
  'ct.o1': 'Заказать сайт',
  'ct.o2': 'Курс по vibe coding',
  'ct.o3': 'Другое',
  'ct.o4': 'AI-чат-бот',
  'ct.o5': 'Автоматизация (CRM)',
  'ct.o6': 'Внутреннее приложение (MVP)',
  'ct.msg': 'Сообщение (необязательно)',
  'ct.submit': 'Отправить',
  'err.name': 'Введите имя (минимум 2 буквы)',
  'err.phone': 'Введите корректный номер телефона (9–15 цифр)',
  'ty.title': 'Спасибо!',
  'ty.text': 'Ваше сообщение готово. Нажмите «Отправить» в WhatsApp.',
  'ty.btn': 'Открыть WhatsApp',
  'ft.privacy': 'Сайт собирает анонимную статистику (без cookie). Данные из формы видит только владелец сайта.'
};

/* Беттин мета-маалыматы */
const META = {
  kg: {
    title: 'vibe_coder.kg портфолиосу: сайттар, CRM жана AI системалар',
    desc: 'Ресторан, кийим дүкөнү, окуу борбору, врачтар жана газоблок өндүрүшү үчүн жасалган беш долбоор. Ачып көрүңүз. Сайт заказ кылуу — WhatsApp аркылуу.'
  },
  ru: {
    title: 'Портфолио vibe_coder.kg: сайты, CRM и AI-системы',
    desc: 'Пять готовых проектов: ресторан, магазин одежды, учебный центр, врачи и производство газоблока. Откройте и попробуйте. Заказать сайт можно в WhatsApp.'
  }
};

/* WhatsApp'ка алдын ала жазылган тексттер */
const WA_TEXT = {
  kg: {
    hero: 'Саламатсызбы! Сайт жасатуу боюнча сурагым бар.',
    landing: 'Саламатсызбы! Landing баракча жасатууну кааладым.',
    site: 'Саламатсызбы! Бизнес сайт жасатууну кааладым.',
    course: 'Саламатсызбы! Vibe coding курсуна жазылгым келет.',
    srv1: 'Саламатсызбы! AI чат-бот жасатууну кааладым.',
    srv2: 'Саламатсызбы! CRM автоматташтырууну кааладым.',
    srv3: 'Саламатсызбы! Лендинг/сайт жасатууну кааладым.',
    srv4: 'Саламатсызбы! Ички башкаруу тиркемесин (MVP) жасатууну кааладым.',
    tb: 'Саламатсызбы! Vibe coding курсунун «Базалык» тарифине алдын ала жазылгым келет.',
    ts: 'Саламатсызбы! Vibe coding курсунун «Стандарт» тарифине алдын ала жазылгым келет.',
    tv: 'Саламатсызбы! Vibe coding курсунун «Премиум VIP» тарифине алдын ала жазылгым келет.',
    w_ali: 'Саламатсызбы! Портфолиодон «Али Повар» сайтын көрдүм. Мага да ушундай сайт керек.',
    w_abad: 'Саламатсызбы! Портфолиодон «Abad» сайтын көрдүм. Мага да ушундай дүкөн сайты керек.',
    w_sabak: 'Саламатсызбы! Портфолиодон «SabakHub» системасын көрдүм. Мага да ушундай CRM керек.',
    w_med: 'Саламатсызбы! Портфолиодон «MedTime» системасын көрдүм. Мага да ушундай система керек.',
    w_gaza: 'Саламатсызбы! Портфолиодон «Gazablok» сайтын көрдүм. Мага да ушундай сайт керек.',
    direct: 'Саламатсызбы!'
  },
  ru: {
    hero: 'Здравствуйте! У меня вопрос по созданию сайта.',
    landing: 'Здравствуйте! Хочу заказать лендинг.',
    site: 'Здравствуйте! Хочу заказать бизнес-сайт.',
    course: 'Здравствуйте! Хочу записаться на курс по vibe coding.',
    srv1: 'Здравствуйте! Хочу заказать AI-чат-бота.',
    srv2: 'Здравствуйте! Хочу заказать автоматизацию CRM.',
    srv3: 'Здравствуйте! Хочу заказать лендинг/сайт.',
    srv4: 'Здравствуйте! Хочу заказать внутреннее приложение (MVP).',
    tb: 'Здравствуйте! Хочу записаться заранее на курс vibe coding, тариф «Базовый».',
    ts: 'Здравствуйте! Хочу записаться заранее на курс vibe coding, тариф «Стандарт».',
    tv: 'Здравствуйте! Хочу записаться заранее на курс vibe coding, тариф «Премиум VIP».',
    w_ali: 'Здравствуйте! Пишу по портфолио: понравился сайт «Али Повар», нужен такой же.',
    w_abad: 'Здравствуйте! Пишу по портфолио: понравился сайт «Abad», нужен такой же для магазина.',
    w_sabak: 'Здравствуйте! Пишу по портфолио: понравилась система «SabakHub», нужна такая же CRM.',
    w_med: 'Здравствуйте! Пишу по портфолио: понравилась система «MedTime», нужна такая же.',
    w_gaza: 'Здравствуйте! Пишу по портфолио: понравился сайт «Gazablok», нужен такой же.',
    direct: 'Здравствуйте!'
  }
};

const waUrl = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

let currentLang = 'kg';

/* Кыргызча баштапкы текстти эстеп калабыз (HTML ичинен) */
const KG = {};
document.querySelectorAll('[data-i18n]').forEach((el) => {
  const key = el.dataset.i18n;
  if (!(key in KG)) KG[key] = el.innerHTML;
});
const KG_PLACEHOLDERS = {};
document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
  KG_PLACEHOLDERS[el.dataset.i18nPlaceholder] = el.getAttribute('placeholder');
});

let langInitDone = false;
function applyLang(lang) {
  currentLang = lang;
  const dict = lang === 'ru' ? RU : KG;
  /* Кыргызча текст HTML'де даяр турат: биринчи жүктөлүштө кайра жазбайбыз (ылдамдык) */
  const skipText = lang === 'kg' && !langInitDone;
  langInitDone = true;

  document.documentElement.lang = lang === 'ru' ? 'ru' : 'ky';
  if (!skipText) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = dict[el.dataset.i18n];
      if (val !== undefined) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      el.setAttribute('placeholder', lang === 'ru' ? RU[key] : KG_PLACEHOLDERS[key]);
    });
  }

  document.title = META[lang].title;
  document.querySelector('meta[name="description"]').setAttribute('content', META[lang].desc);

  /* WhatsApp шилтемелери */
  document.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waUrl(WA_TEXT[lang][a.dataset.wa] || WA_TEXT[lang].direct);
  });

  /* Активдүү тил баскычы */
  document.querySelectorAll('.lang-btn').forEach((b) => {
    const active = b.dataset.lang === lang;
    b.setAttribute('aria-pressed', String(active));
  });

  try { localStorage.setItem('lang', lang); } catch (e) { /* жок болсо мейли */ }

  measure();
}

/* ---------- 4. ПОРТФОЛИО СЦЕНДЕРИ ----------
   Ар бир .sheet экранга жабышып, кийинкиси анын үстүнө сыйгалап чыгат.
   --s: 0 = барак ылдыйдан көрүндү, 1 = экранды толук ээледи, 2 = артынан дагы бир экран өттү.
   Калган кыймылдын баары CSS'те, ушул бир сандан эсептелет. */
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const scenes = [...document.querySelectorAll('.sheet')].map((el) => ({ el, mark: el.previousElementSibling, name: el.dataset.scene, h: 0, s: -1 }));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* Gazablok дубалы: блоктор ылдыйдан өйдө кезек менен түшөт */
(function buildWall() {
  const wall = document.querySelector('.wall');
  if (!wall) return;
  const ROWS = 8, COLS = 6, accent = new Set(['1-4', '3-0', '6-5', '7-2']);
  const frag = document.createDocumentFragment();
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c <= COLS; c++) {
      const b = document.createElement('i');
      if (accent.has(r + '-' + c)) b.className = 'hot';
      const shift = r % 2 ? 0.5 : 0;
      b.style.left = (c - shift) / COLS * 100 + '%';
      b.style.bottom = r / ROWS * 100 + '%';
      b.style.setProperty('--d', (0.25 + r * 0.085 + ((c * 7 + r * 3) % 5) * 0.03).toFixed(3));
      frag.appendChild(b);
    }
  }
  wall.appendChild(frag);
})();

const hourHand = document.querySelector('.clock .hh');
const minHand = document.querySelector('.clock .mh');
const dayItems = [...document.querySelectorAll('.day li')];
const DAY = [450, 465, 750, 1030]; /* 07:30, 07:45, 12:30, 17:10 — мүнөт менен */
function setClock(s) {
  const k = clamp((s - 0.7) / 0.65, 0, 1) * (DAY.length - 1);
  const i = Math.min(Math.floor(k), DAY.length - 2);
  const m = DAY[i] + (DAY[i + 1] - DAY[i]) * (k - i);
  hourHand.setAttribute('transform', `rotate(${(m * 0.5).toFixed(1)} 100 100)`);
  minHand.setAttribute('transform', `rotate(${(m * 6 % 360).toFixed(1)} 100 100)`);
  const now = Math.round(k);
  dayItems.forEach((li, n) => li.classList.toggle('on', n === now));
}

/* Илгичтеги экрандар: скроллдун ылдамдыгына жараша термелет (жөнөкөй маятник) */
const rack = document.querySelector('.s-abad .scene');
let swing = 0, swingV = 0, lastY = scrollY, swinging = false;
function pendulum() {
  swingV += -swing * 0.035 - swingV * 0.045;
  swing += swingV;
  rack.style.setProperty('--sw', swing.toFixed(3));
  if (Math.abs(swing) + Math.abs(swingV) > 0.01) requestAnimationFrame(pendulum);
  else swinging = false;
}

function measure() {
  scenes.forEach((x) => { x.h = x.el.offsetHeight; });
  scenes.forEach((x) => x.el.style.setProperty('--stick', Math.min(0, innerHeight - x.h) + 'px'));
  paint();
}
let ticking = false;
function paint() {
  ticking = false;
  const vh = innerHeight;
  const dy = scrollY - lastY; lastY = scrollY;
  scenes.forEach((x) => {
    /* Телефондо барак экрандан бийик: сцена көрүнгөнгө чейин кыймылды бир аз кечиктиребиз */
    const lag = clamp((x.h - vh) / vh, 0, 0.6) * 0.8;
    const s = calm.matches ? 1.6 : clamp((vh - x.mark.getBoundingClientRect().bottom) / vh - lag, 0, 2.2);
    if (Math.abs(s - x.s) < 0.002) return;
    x.s = s;
    x.el.style.setProperty('--s', s.toFixed(3));
    x.el.classList.toggle('hit', s > 1.02);
    if (x.name === 'sabak') setClock(s);
    if (x.name === 'abad' && !calm.matches && s > 0.1 && s < 2.1) {
      swingV += clamp(dy, -60, 60) * 0.006;
      if (!swinging) { swinging = true; requestAnimationFrame(pendulum); }
    }
  });
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }, { passive: true });
addEventListener('resize', measure);
addEventListener('load', measure);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

document.querySelectorAll('.lang-btn').forEach((b) =>
  b.addEventListener('click', () => applyLang(b.dataset.lang))
);

let saved = 'kg';
try { saved = localStorage.getItem('lang') || 'kg'; } catch (e) { /* ignore */ }
applyLang(saved === 'ru' ? 'ru' : 'kg');

/* Telegram (болсо гана көрсөтөбүз) */
if (CONFIG.telegramUser) {
  const row = document.getElementById('tgRow');
  const tgUrl = `https://t.me/${CONFIG.telegramUser}`;
  document.getElementById('tgLink').href = tgUrl;
  row.classList.remove('hidden');
  const foot = document.getElementById('tgFoot');
  foot.href = tgUrl;
  foot.classList.remove('hidden');
}

/* ---------- 3. МОБИЛДИК МЕНЮ ---------- */
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

function setMenu(open) {
  mobileNav.classList.toggle('hidden', !open);
  menuBtn.classList.toggle('on', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(mobileNav.classList.contains('hidden')));
mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- 5. ФОРМА ---------- */
const form = document.getElementById('leadForm');
const formShownAt = Date.now();
const thanks = document.getElementById('thanks');
const fName = document.getElementById('fName');
const fPhone = document.getElementById('fPhone');

function setError(input, errId, bad) {
  document.getElementById(errId).classList.toggle('hidden', !bad);
  input.setAttribute('aria-invalid', String(bad));
}

const nameOk = () => fName.value.trim().length >= 2;
const phoneOk = () => {
  const digits = fPhone.value.replace(/\D/g, '');
  return /^[+\d\s()-]+$/.test(fPhone.value.trim()) && digits.length >= 9 && digits.length <= 15;
};

fName.addEventListener('blur', () => setError(fName, 'eName', !nameOk()));
fPhone.addEventListener('blur', () => setError(fPhone, 'ePhone', !phoneOk()));

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const okName = nameOk();
  const okPhone = phoneOk();
  setError(fName, 'eName', !okName);
  setError(fPhone, 'ePhone', !okPhone);
  if (!okName || !okPhone) {
    (okName ? fPhone : fName).focus();
    return;
  }

  /* Даяр билдирүүнү түзөбүз */
  const topicSel = document.getElementById('fTopic');
  const topic = topicSel.options[topicSel.selectedIndex].textContent;
  const msg = clean(document.getElementById('fMsg').value, 500);
  const L = currentLang === 'ru'
    ? { hi: 'Здравствуйте!', name: 'Меня зовут', phone: 'Телефон', topic: 'Интересует' }
    : { hi: 'Саламатсызбы!', name: 'Мен', phone: 'Телефон', topic: 'Кызыккан тема' };
  const text = `${L.hi} ${L.name}: ${clean(fName.value, 60)}. ${L.phone}: ${clean(fPhone.value, 20)}. ${L.topic}: ${topic}.${msg ? ' ' + msg : ''}`;
  const url = waUrl(text);

  /* Заявканы базага сактайбыз (бот болсо — жымжырттык менен өткөрүп жиберебүз) */
  const spam = document.getElementById('fWebsite').value !== '' || Date.now() - formShownAt < 2500;
  if (!spam) {
    send({
      t: 'lead', name: clean(fName.value, 60), phone: clean(fPhone.value, 20),
      topic, msg, hp: '', ...ctx()
    });
    track('form_submit', topicSel.value);
  }

  /* «Рахмат» көрсөтөбүз жана WhatsApp'ты ачабыз */
  document.getElementById('thanksWa').href = url;
  form.classList.add('hidden');
  thanks.classList.remove('hidden');
  window.open(url, '_blank', 'noopener,noreferrer');
});

/* ---------- 6. СТАТИСТИКА ЖАНА ЗАЯВКАЛАР БАЗАСЫ ----------
   Бардыгы CONFIG.collectUrl бош болсо өчүк. Статистика анонимдүү: cookie жок, жеке маалымат жок,
   "Do Not Track" / Global Privacy Control күйгүзүлгөн болсо — жөнөтүлбөйт.
   Заявкалар (форма) гана — колдонуучу өзү жөнөткөндө — Google Sheets'ке түшөт. Маалыматты ээси гана көрөт. */
const dnt = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;

let sid = '';
try {
  sid = sessionStorage.getItem('sid') || '';
  if (!sid) { sid = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); sessionStorage.setItem('sid', sid); }
} catch (e) { sid = 'na'; }

const qs = new URLSearchParams(location.search);
const refHost = () => { try { const h = new URL(document.referrer).host; return h && h !== location.host ? h : ''; } catch (e) { return ''; } };
const ctx = () => ({
  sid, lang: currentLang,
  dev: innerWidth < 768 ? 'mobile' : innerWidth < 1100 ? 'tablet' : 'desktop',
  src: clean(qs.get('utm_source') || refHost() || 'direct', 40),
  cam: clean(qs.get('utm_campaign') || '', 40)
});

function send(payload) {
  if (!CONFIG.collectUrl) return;
  try {
    fetch(CONFIG.collectUrl, {
      method: 'POST', mode: 'no-cors', keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ k: CONFIG.siteKey, ...payload })
    }).catch(() => {});
  } catch (e) { /* статистика сайттын иштешин бузбашы керек */ }
}
function track(ev, detail) {
  if (dnt) return;
  send({ t: 'ev', ev, d: clean(detail || '', 40), ...ctx() });
}

if (CONFIG.collectUrl) {
  const note = document.getElementById('privacyNote');
  if (note) note.classList.remove('hidden');

  track('page_view');

  /* Бөлүмдөр көрүндү (ар бири бир гана жолу) */
  if ('IntersectionObserver' in window) {
    const seen = new Set();
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !seen.has(en.target)) { seen.add(en.target); track('section', en.target.id || en.target.dataset.track); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('main section[id], main [data-track]').forEach((s) => sio.observe(s));
  }

  /* Скролл тереңдиги */
  const marks = [25, 50, 75, 100]; const hit = new Set();
  addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = Math.round((h.scrollTop + innerHeight) / h.scrollHeight * 100);
    marks.forEach((m) => { if (pct >= m && !hit.has(m)) { hit.add(m); track('scroll', String(m)); } });
  }, { passive: true });

  /* Баскычтар: WhatsApp (кайсы кызмат/тариф), Telegram */
  document.addEventListener('click', (e) => {
    const wa = e.target.closest('[data-wa]');
    if (wa) { track('cta_wa', wa.dataset.wa); return; }
    if (e.target.closest('#tgLink, #tgFoot')) track('cta_tg', '');
    /* Портфолиодон кайсы жумуштун сайты ачылды («Статистика» барагында бөлүмдөр менен бирге көрүнөт) */
    const open = e.target.closest('[data-open]');
    if (open) track('section', 'ачылды: ' + open.dataset.open);
  });

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => track('lang', b.dataset.lang)));
  fName.addEventListener('focus', () => track('form_start', ''), { once: true });

  /* Баракчада канча убакыт болду */
  const t0 = Date.now();
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') track('leave', String(Math.min(Math.round((Date.now() - t0) / 1000), 3600)));
  });
}

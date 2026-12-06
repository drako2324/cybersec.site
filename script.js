const roles = [
  {
    id: "pentester",
    title: "Этичный хакер",
    english: "Penetration Tester",
    intro: "Проверяет системы на уязвимости только с разрешения владельца. Описывает риски и помогает команде исправить найденные проблемы.",
    tasks: ["Проводит согласованные проверки безопасности.", "Готовит отчёты о рисках и способах исправления.", "Обсуждает результаты с разработчиками и администраторами."],
    learn: ["Компьютерные сети и операционные системы.", "Основы веб-технологий и программирования.", "Принципы ответственного тестирования и правила авторизации работ."],
    start: "Начните с сетей, Linux и основ веба. Для практики используйте только учебные стенды, где тестирование разрешено.",
    difficulty: "Высокая. Нужна широкая техническая база и регулярная практика.",
    universities: "Для поиска программ рассмотрите МИРЭА, МИФИ, МГТУ им. Баумана, ИТМО и СПбГУТ. Проверяйте учебный план и правила приёма конкретной программы.",
    areas: [4, 4, 3, 2],
    subroles: [
      ["web", "Проверка веб-приложений"],
      ["infra", "Проверка инфраструктуры"],
      ["redteam", "Командные учения по защите"]
    ]
  },
  {
    id: "analyst",
    title: "Аналитик информационной безопасности",
    english: "Security Analyst",
    intro: "Следит за событиями безопасности, разбирает подозрительную активность и помогает организациям реагировать на инциденты.",
    tasks: ["Изучает события и журналы систем.", "Помогает классифицировать инциденты.", "Передаёт техническим командам понятные выводы."],
    learn: ["Сети и операционные системы.", "Основы журналирования и мониторинга.", "Документирование, анализ и порядок реагирования на инциденты."],
    start: "Начните с основ сетей и Windows или Linux. Затем учитесь читать учебные журналы событий и объяснять, что в них происходит.",
    difficulty: "Средняя или высокая. Важны последовательность, внимательность и умение анализировать информацию.",
    universities: "При поиске программ можно посмотреть МИРЭА, МИФИ, МГТУ им. Баумана, УрФУ и НГУ.",
    areas: [3, 2, 5, 2],
    subroles: [
      ["soc", "Аналитик центра мониторинга"],
      ["incident", "Аналитик инцидентов"],
      ["risk", "Аналитик рисков"]
    ]
  },
  {
    id: "engineer",
    title: "Инженер по безопасности",
    english: "Security Engineer",
    intro: "Настраивает технические средства защиты и помогает безопасно эксплуатировать сети, серверы, устройства и облачные сервисы.",
    tasks: ["Настраивает защитные решения.", "Сотрудничает с администраторами и разработчиками.", "Автоматизирует повторяющиеся задачи."],
    learn: ["Сети, Linux и Windows.", "Основы администрирования и облачных сервисов.", "Скрипты, контроль изменений и управление конфигурацией."],
    start: "Полезно сначала получить базу системного администрирования и сетей. Затем изучать, как в организации настраивают и сопровождают защиту.",
    difficulty: "Высокая. Требуется понимание инфраструктуры и готовность разбираться в её устройстве.",
    universities: "Рассмотрите программы МИФИ, МИРЭА, МГТУ им. Баумана, ИТМО и УрФУ.",
    areas: [5, 3, 3, 4],
    subroles: [
      ["network", "Инженер сетевой безопасности"],
      ["cloud", "Инженер облачной безопасности"],
      ["endpoint", "Защита рабочих устройств"]
    ]
  },
  {
    id: "architect",
    title: "Архитектор безопасности",
    english: "Security Architect",
    intro: "Проектирует подход к защите организации, сервиса или продукта, учитывая устройство систем, риски и требования.",
    tasks: ["Продумывает защиту новых систем.", "Согласует решения с техническими командами.", "Оценивает риски и объясняет компромиссы."],
    learn: ["Архитектура программных и инфраструктурных систем.", "Сети, облака и управление рисками.", "Техническое проектирование и коммуникация."],
    start: "Это обычно не первая должность. Полезный маршрут начинается с инженерной или аналитической роли и постепенно расширяется до проектирования.",
    difficulty: "Высокая. Обычно нужны опыт и понимание нескольких технических областей.",
    universities: "Базовые технические программы можно искать в МИФИ, МГТУ им. Баумана, ИТМО, МФТИ и ВШЭ. Архитектором обычно становятся после практического опыта.",
    areas: [4, 3, 4, 5],
    subroles: [
      ["cloudarch", "Архитектор облачной защиты"],
      ["enterprise", "Архитектор корпоративной безопасности"],
      ["productarch", "Архитектор безопасности продукта"]
    ]
  },
  {
    id: "iam",
    title: "Специалист по управлению идентификацией и доступом",
    english: "IAM Specialist",
    intro: "Помогает управлять учётными записями и доступом сотрудников к системам, чтобы права соответствовали рабочим задачам.",
    tasks: ["Настраивает роли и правила доступа.", "Сопровождает создание и закрытие учётных записей.", "Работает с владельцами систем и ИТ-командами."],
    learn: ["Каталоги пользователей и управление учётными записями.", "Аутентификация и контроль доступа.", "Основы сетей и администрирования."],
    start: "Начните с базового администрирования и понимания учётных записей. Затем изучайте жизненный цикл доступа и управление ролями.",
    difficulty: "Средняя или высокая. Нужны аккуратность, системность и понимание процессов организации.",
    universities: "Для технической базы можно изучить программы МИРЭА, МИФИ, МГТУ им. Баумана, СПбГУТ и УрФУ.",
    areas: [3, 2, 3, 4],
    subroles: [
      ["access", "Управление правами доступа"],
      ["identity", "Управление цифровыми идентичностями"],
      ["iamarch", "Проектирование IAM-систем"]
    ]
  },
  {
    id: "threat",
    title: "Аналитик угроз",
    english: "Threat Intelligence Analyst",
    intro: "Изучает сведения о киберугрозах, проверяет источники и объясняет, какие риски могут быть важны для конкретной организации.",
    tasks: ["Сопоставляет сведения из разных источников.", "Описывает возможные риски для организации.", "Готовит аналитические материалы для команд защиты."],
    learn: ["Сети и основы информационной безопасности.", "Проверка источников и анализ информации.", "Письменная коммуникация и структурирование выводов."],
    start: "Развивайте исследовательские навыки и основы сетей. Учитесь отделять проверяемые сведения от предположений.",
    difficulty: "Средняя или высокая. Важны критическое мышление, терпение и грамотная письменная речь.",
    universities: "При выборе технической программы можно рассмотреть МИФИ, МИРЭА, МГТУ им. Баумана, НГУ и ИТМО.",
    areas: [2, 2, 5, 3],
    subroles: [
      ["intel", "Аналитик киберугроз"],
      ["fraud", "Аналитик мошеннических схем"],
      ["osint", "Исследователь открытых источников"]
    ]
  },
  {
    id: "appsec",
    title: "Специалист по безопасности приложений",
    english: "Application Security Engineer",
    intro: "Помогает разработчикам находить и исправлять проблемы безопасности в программном обеспечении на разных этапах разработки.",
    tasks: ["Обсуждает требования к безопасности приложения.", "Помогает анализировать результаты проверок.", "Предлагает улучшения процесса разработки."],
    learn: ["Основы программирования и веб-приложений.", "Базы данных, тестирование и контроль версий.", "Безопасная разработка и совместная работа с командой."],
    start: "Выберите язык программирования и сделайте небольшой учебный проект. Затем изучайте, как безопасно проектировать, проверять и сопровождать приложения.",
    difficulty: "Высокая. Нужно понимать и разработку, и способы защиты программ.",
    universities: "Для технической базы рассмотрите ИТМО, МИФИ, МИРЭА, МГТУ им. Баумана и МФТИ.",
    areas: [3, 5, 3, 3],
    subroles: [
      ["securedev", "Безопасная разработка"],
      ["review", "Анализ безопасности кода"],
      ["product", "Безопасность программного продукта"]
    ]
  }
];

const areas = ["Сети и системы", "Программирование", "Анализ", "Проектирование"];
const app = document.querySelector("#app");
const query = new URLSearchParams(window.location.search);

function esc(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function roleUrl(role, sub = "") {
  const suffix = sub ? `&sub=${encodeURIComponent(sub)}` : "";
  return `page.html?view=profession&role=${encodeURIComponent(role)}${suffix}`;
}

function roleCards() {
  return roles.map((role, index) => `
    <article class="role-card">
      <span class="role-number">${String(index + 1).padStart(2, "0")} / направление</span>
      <h3>${esc(role.title)}</h3>
      <p class="english">${esc(role.english)}</p>
      <p>${esc(role.intro)}</p>
      <div class="subrole-list">
        ${role.subroles.map(([id, title]) =>
          `<a href="${roleUrl(role.id, id)}">${esc(title)}</a>`
        ).join("")}
      </div>
      <a class="button-link" href="${roleUrl(role.id)}">О профессии</a>
    </article>
  `).join("");
}

function chartFor(role) {
  const focusNames = [
    "Сети и системы",
    "Программирование",
    "Анализ",
    "Проектирование"
  ];

  function focusDescription(score) {
    if (score >= 4) {
      return "частый фокус";
    }

    if (score === 3) {
      return "регулярно встречается";
    }

    return "встречается реже";
  }

  return `
    <div class="chart-card focus-card">
      <span class="eyebrow">Рабочие акценты</span>
      <h2>На что обращают внимание в этой профессии</h2>
      <p class="chart-note">
        Условная схема для знакомства с направлением. В реальной работе
        задачи зависят от команды и компании.
      </p>

      <div class="focus-list">
        ${focusNames.map((name, index) => {
          const score = role.areas[index];

          return `
            <div class="focus-row">
              <span class="focus-name">${name}</span>
              <span class="focus-dots" aria-label="${name}, ${score} из 5">
                ${Array.from({ length: 5 }, (_, dotIndex) => `
                  <span class="focus-dot ${dotIndex < score ? "is-active" : ""}"></span>
                `).join("")}
              </span>
              <span class="focus-description">${focusDescription(score)}</span>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function homePage() {
  app.innerHTML = `
    <section class="hero wrap">
      <span class="eyebrow">Карта профессий и специализаций</span>
      <h1>Кибербезопасность – больше, чем одна профессия</h1>
      <p>
        Изучите направления, их специализации и знания, которые могут
        пригодиться для старта.
      </p>
    </section>

    <section class="section wrap">
      <div class="root-node">Кибербезопасность</div>
      <div class="role-map">${roleCards()}</div>
    </section>

    <section class="section wrap">
      <div class="columns">
        <div class="info-card">
          <h3>Не знаете, с чего начать?</h3>
          <p>
            Посмотрите примерный порядок обучения: от базовых знаний
            к специализации и учебным проектам.
          </p>
          <a class="button-link" href="page.html?view=roadmap">Открыть план обучения</a>
        </div>

        <div class="info-card">
          <h3>Ищете материалы?</h3>
          <p>
            В разделе ресурсов собраны документация и справочные материалы.
            Перед обучением проверяйте даты и содержание источников.
          </p>
          <a class="button-link" href="page.html?view=resources">Перейти к ресурсам</a>
        </div>
      </div>
    </section>
  `;
}

function professionPage() {
  const role = roles.find(item => item.id === query.get("role"));

  if (!role) {
    app.innerHTML = `<section class="page-shell"><h1 class="page-title">Профессия не найдена</h1><a class="back-link" href="page.html?view=professions">Открыть список профессий</a></section>`;
    return;
  }

  const subId = query.get("sub");
  const selectedSub = role.subroles.find(item => item[0] === subId);

  app.innerHTML = `
    <article class="page-shell">
      <a class="back-link" href="page.html?view=professions">← Все профессии</a>
      <p class="eyebrow">Профессия и специализации</p>
      <h1 class="page-title">${esc(role.title)}</h1>
      <p class="role-subtitle">${esc(role.english)}</p>
      <p class="lead">${esc(role.intro)}</p>

      ${selectedSub ? `
        <div class="info-card" style="margin-top:22px">
          <span class="kicker">Выбранная специализация</span>
          <h2>${esc(selectedSub[1])}</h2>
          <p>Это возможное ответвление внутри направления. Название и круг задач могут отличаться в разных компаниях. Для начала изучите общую базу профессии, затем уточняйте требования по вакансиям и учебным материалам.</p>
        </div>
      ` : ""}

      <div class="details-grid">
        <section class="info-card">
          <h2>Что делает специалист</h2>
          <p>${esc(role.intro)}</p>
        </section>
        <section class="info-card">
          <h2>Сложность</h2>
          <p>${esc(role.difficulty)}</p>
        </section>
      </div>

      <section class="info-card">
        <h2>Типичные задачи</h2>
        <ul class="list-clean">${role.tasks.map(task => `<li>${esc(task)}</li>`).join("")}</ul>
      </section>

      <section class="info-card" style="margin-top:14px">
        <h2>Что изучать</h2>
        <ul class="list-clean">${role.learn.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
        <p><strong>Первый шаг.</strong> ${esc(role.start)}</p>
      </section>

      <section class="section">
        <h2 class="section-title">Ответвления и специализации</h2>
        <div class="columns">
          ${role.subroles.map(([id, title]) => `
            <div class="info-card">
              <h3>${esc(title)}</h3>
              <p>Узкая область внутри направления. Посмотрите её описание и подумайте, какие задачи вам интереснее.</p>
              <a class="button-link" href="${roleUrl(role.id, id)}">Подробнее</a>
            </div>
          `).join("")}
        </div>
      </section>

      ${chartFor(role)}

        <section class="info-card">
        <h2>Вузы и обучение</h2>
        <p>${esc(role.universities)}</p>
        <p>
        В вузе проверяйте не только название направления, но и учебный план:
        важны профильные предметы, практические занятия и возможность делать
        проекты по выбранной теме.
    </p>
    <p>
        Требования к ЕГЭ зависят от программы и года поступления.
        Проверяйте правила приёма на сайте конкретного вуза.
    </p>
    </section>

    <section class="section">
    <h2 class="section-title">Карьерные уровни и примерные зарплаты</h2>

    <div class="level-row">
        <strong>Junior</strong>
        <p>
        Начальный уровень, задачи выполняются при поддержке команды.
        Ориентир по зарплате – примерно 70–140 тыс. рублей в месяц.
        </p>
    </div>

    <div class="level-row">
        <strong>Middle</strong>
        <p>
        Самостоятельная работа над типовыми задачами.
        Ориентир – примерно 140–260 тыс. рублей в месяц.
        </p>
    </div>

    <div class="level-row">
        <strong>Senior</strong>
        <p>
        Сложные задачи, технические решения и помощь коллегам.
        Ориентир – примерно 230–420 тыс. рублей в месяц.
        </p>
    </div>

    <div class="level-row">
        <strong>Lead</strong>
        <p>
        Руководство командой или направлением.
        Ориентир – примерно 320–600 тыс. рублей в месяц и выше.
        </p>
    </div>
      <p class="disclaimer">Зарплаты намеренно не указаны как точные числа. Они меняются по городам, специализациям и компаниям. Для оценки смотрите свежие вакансии с похожими обязанностями и отмечайте дату проверки.</p>
    </article>
  `;
}

function professionsPage() {
  app.innerHTML = `
    <section class="page-shell">
      <span class="eyebrow">Обзор</span>
      <h1 class="page-title">Профессии и их ответвления</h1>
      <p class="lead">Откройте направление, чтобы увидеть задачи, навыки для старта, варианты специализации и учебные ориентиры.</p>
      <div class="role-map" style="margin-top:32px">${roleCards()}</div>
    </section>
  `;
}
function roadmapPage() {
  const steps = [
    ["Освойте основы", "Разберитесь в основах сетей, операционных систем и работе компьютера."],
    ["Познакомьтесь с программированием", "Выберите начальный язык и попробуйте написать небольшую учебную программу."],
    ["Выберите направление", "Сравните профессии и решите, какие задачи вам интереснее: анализ, инфраструктура, приложения или проектирование."],
    ["Практикуйтесь в учебной среде", "Используйте специально подготовленные учебные задания, где практика разрешена."],
    ["Соберите учебные проекты", "Записывайте, что вы сделали, чему научились и какие выводы получили."]
  ];

  app.innerHTML = `
    <section class="page-shell">
      <span class="eyebrow">План обучения</span>
      <h1 class="page-title">От основ к специализации</h1>
      <p class="lead">
        Это примерный маршрут, а не обязательная программа.
        Этапы можно проходить в своём темпе и менять под выбранное направление.
      </p>

      <div class="timeline">
        ${steps.map(([title, text]) => `
          <article class="timeline-card">
            <h3>${title}</h3>
            <p>${text}</p>
          </article>
        `).join("")}
      </div>

      <div class="info-card">
        <h2>Как пользоваться планом</h2>
        <p>
          Не обязательно ждать, пока выучите всё. Выберите одно направление,
          изучите его базовые требования и возвращайтесь к недостающим темам
          по мере обучения.
        </p>
      </div>
    </section>
  `;
}
function resourcesPage() {
  const resources = [
    [
      "MDN Web Security",
      "Материалы Mozilla о безопасности веб-сайтов и браузерных технологий.",
      "https://developer.mozilla.org/en-US/docs/Web/Security"
    ],
    [
      "NIST Cybersecurity Framework",
      "Материалы об организации процессов кибербезопасности.",
      "https://www.nist.gov/cyberframework"
    ],
    [
      "MITRE ATT&CK",
      "Справочная база для изучения поведения угроз в контексте защиты.",
      "https://attack.mitre.org/"
    ],
    [
      "БДУ ФСТЭК России",
      "Банк данных об угрозах безопасности информации.",
      "https://bdu.fstec.ru/"
    ]
  ];

  app.innerHTML = `
    <section class="page-shell">
      <span class="eyebrow">Учебная библиотека</span>
      <h1 class="page-title">Ресурсы для изучения</h1>
      <p class="lead">
        Начните с документации и материалов организаций.
        Проверяйте содержание и актуальность на сайте первоисточника.
      </p>

      <div class="columns resource-grid">
        ${resources.map(([title, text, url]) => `
          <article class="resource-card">
            <h3>${esc(title)}</h3>
            <p>${esc(text)}</p>
            <a
              class="button-link"
              href="${url}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть источник
            </a>
          </article>
        `).join("")}
      </div>

      <p class="disclaimer">
        Практикуйте только в учебных средах, где владелец прямо разрешает
        выполнение упражнений.
      </p>
    </section>
  `;
}

function articlesPage() {
  const articles = [
    ["Чем отличаются семь профессий", "Обзор ролей, типичных задач и того, как они сотрудничают.", "Вводный материал"],
    ["Как выбрать первую специализацию", "Сравните интерес к системам, анализу, разработке и проектированию.", "Учебная заметка"],
    ["Как читать описание вакансии", "Смотрите на обязанности и требования, а не только на название должности.", "Практическая заметка"],
    ["Как собрать учебное портфолио", "Показывайте собственные учебные проекты и описывайте, чему научились.", "Практическая заметка"]
  ];

  app.innerHTML = `
    <section class="page-shell">
      <span class="eyebrow">Библиотека сайта</span>
      <h1 class="page-title">Статьи</h1>
      <p class="lead">Здесь пока учебные темы, а не лента свежих новостей. Перед публикацией материалов о событиях добавляйте первоисточники, автора и дату проверки.</p>
      <div class="columns" style="margin-top:30px">
        ${articles.map(([title, text, tag]) => `
          <article class="article-card">
            <span class="tag">${esc(tag)}</span>
            <h3 style="margin-top:13px">${esc(title)}</h3>
            <p>${esc(text)}</p>
          </article>
        `).join("")}
      </div>
      <p class="disclaimer">Внешние новости и требования вузов не загружаются автоматически. Дату обновления можно ставить после ручной проверки источника.</p>
    </section>
  `;
}

function glossaryPage() {
  const terms = [
    ["Уязвимость", "Недостаток в системе, который может привести к нежелательным последствиям."],
    ["Инцидент", "Событие, которое повлияло или могло повлиять на безопасность информации или систем."],
    ["Аутентификация", "Проверка того, что пользователь действительно является тем, за кого себя выдаёт."],
    ["Контроль доступа", "Правила, определяющие, кому разрешено пользоваться ресурсом и какие действия доступны."],
    ["Лог", "Запись о событиях, происходивших в программе или системе."],
    ["Многофакторная аутентификация", "Подтверждение входа с помощью нескольких независимых способов проверки."]
  ];

  app.innerHTML = `
    <section class="page-shell">
      <span class="eyebrow">Словарь</span>
      <h1 class="page-title">Термины простыми словами</h1>
      <div class="columns" style="margin-top:28px">
        ${terms.map(([term, definition]) => `
          <article class="glossary-card">
            <h3>${esc(term)}</h3>
            <p>${esc(definition)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function pageRouter() {
  const view = query.get("view");

  if (view === "profession") {
    professionPage();
  } else if (view === "professions") {
    professionsPage();
  } else if (view === "roadmap") {
    roadmapPage();
  } else if (view === "resources") {
    resourcesPage();
  } else if (view === "articles") {
    articlesPage();
  } else if (view === "glossary") {
    glossaryPage();
  } else {
    app.innerHTML = `<section class="page-shell"><h1 class="page-title">Страница не найдена</h1><a class="back-link" href="index.html">На главную</a></section>`;
  }
}

if (document.body.dataset.template === "home") {
  homePage();
} else {
  pageRouter();
}

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    siteNav.classList.toggle("is-open", !open);
  });
}
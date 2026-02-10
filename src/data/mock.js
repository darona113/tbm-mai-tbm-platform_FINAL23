import { nanoid } from 'nanoid'

export const ROLE_CATALOG = [
  {
    key: 'pm',
    title: 'Project Manager',
    about: 'Коммуникация с заказчиком, приоритезация, риски, презентации.'
  },
  {
    key: 'tl',
    title: 'Team Lead',
    about: 'Организация команды, планирование спринтов, синхронизация ролей.'
  },
  {
    key: 'techlead',
    title: 'Tech Lead',
    about: 'Архитектура, стек, код-ревью, качество, DevOps-практики.'
  },
  {
    key: 'frontend',
    title: 'Frontend Engineer',
    about: 'Интерфейсы, роутинг, состояние, интеграции, анимации.'
  },
  {
    key: 'backend',
    title: 'Backend Engineer',
    about: 'API, бизнес-логика, базы данных, безопасность, интеграции.'
  },
  {
    key: 'uiux',
    title: 'UI/UX Designer',
    about: 'Флоу, прототипы, дизайн-система, доступность, макеты.'
  },
  {
    key: 'qa',
    title: 'QA / Tester',
    about: 'Тест-планы, регресс, баг-репорты, качество релиза.'
  },
  {
    key: 'analyst',
    title: 'Business Analyst',
    about: 'Требования, пользовательские истории, критерии приемки.'
  },
  {
    key: 'data',
    title: 'Data / ML',
    about: 'Сбор данных, модели, метрики, эксперименты, пайплайны.'
  },
  {
    key: 'devops',
    title: 'DevOps',
    about: 'CI/CD, инфраструктура, контейнеризация, мониторинг.'
  },
  {
    key: 'content',
    title: 'Content / Presentation',
    about: 'Тексты, визуализации, демо, питч, итоговая защита.'
  }
]

export const COMPANIES = [
  { id: 'rostec', name: 'Ростех', tag: 'Aviation Tech' },
  { id: 'sber', name: 'Сбер', tag: 'AI & Platforms' },
  { id: 'yandex', name: 'Яндекс', tag: 'Products' },
  { id: 'aeroflot', name: 'Аэрофлот', tag: 'Operations' },
  { id: 'vtb', name: 'ВТБ', tag: 'FinTech' },
  { id: 'mai-lab', name: 'MAI Lab', tag: 'Research' }
]

export function makeInitialState() {
  const users = [
    {
      id: 'u_dasha',
      name: "Дарина",
      group: 'МАИ • ПМИ',
      track: 'Цифровая кафедра',
      bio: 'Люблю красивые интерфейсы и быстрые прототипы.',
      skills: ['Frontend', 'UI', 'Motion'],
      availability: '10-12ч/нед'
    },
    {
      id: 'u_artyom',
      name: 'Артём',
      group: 'МАИ • ФИиТ',
      track: 'Цифровая кафедра',
      bio: 'Бэкенд, интеграции, базы.',
      skills: ['Backend', 'PostgreSQL', 'API'],
      availability: '8-10ч/нед'
    },
    {
      id: 'u_sonya',
      name: 'Соня',
      group: 'МАИ • ИТ',
      track: 'Цифровая кафедра',
      bio: 'Дизайн-системы, UX и прототипы.',
      skills: ['UI/UX', 'Figma', 'Research'],
      availability: '6-8ч/нед'
    },
    {
      id: 'u_ilya',
      name: 'Илья',
      group: 'МАИ • ИВТ',
      track: 'Цифровая кафедра',
      bio: 'QA: тесты, чек-листы и порядок.',
      skills: ['QA', 'Automation', 'Docs'],
      availability: '6-9ч/нед'
    },
    {
      id: 'u_mila',
      name: 'Мила',
      group: 'МАИ • Математика',
      track: 'Цифровая кафедра',
      bio: 'Данные, метрики, ML.',
      skills: ['Data', 'ML', 'Analytics'],
      availability: '8-12ч/нед'
    }
  ]

  const projects = [
    {
      id: 'p1',
      title: 'Сборка команд для кейсов цифровой кафедры',
      companyId: 'mai-lab',
      status: 'open',
      tags: ['platform', 'web', 'teamwork'],
      short: 'Кейсы от заказчиков, сбор команды, задачи, прогресс и защита.',
      deadline: '2026-04-20',
      difficulty: 'Medium',
      points: 100
    },
    {
      id: 'p2',
      title: 'Дашборд прогресса по проектам',
      companyId: 'sber',
      status: 'open',
      tags: ['analytics', 'dashboard', 'charts'],
      short: 'Метрики выполнения задач, velocity команды, burn-down, качество.',
      deadline: '2026-04-08',
      difficulty: 'Hard',
      points: 130
    },
    {
      id: 'p3',
      title: 'Нейронка для классификации заявок',
      companyId: 'vtb',
      status: 'open',
      tags: ['ml', 'nlp', 'pipeline'],
      short: 'Классификация обращений + витрина качества модели.',
      deadline: '2026-05-02',
      difficulty: 'Hard',
      points: 150
    }
  ]

  const updates = [
    {
      id: 'up1',
      projectId: 'p1',
      at: '2026-02-05',
      type: 'brief',
      title: 'Бриф обновлён',
      text: 'Добавили требование: командная доска задач и роли участников с правами.'
    },
    {
      id: 'up2',
      projectId: 'p1',
      at: '2026-02-07',
      type: 'file',
      title: 'Прикреплён шаблон защиты',
      text: 'Структура презентации + критерии оценивания.'
    },
    {
      id: 'up3',
      projectId: 'p2',
      at: '2026-02-02',
      type: 'kpi',
      title: 'Набор метрик согласован',
      text: 'Velocity, WIP, lead time, bug rate, coverage, NPS команды.'
    }
  ]

  const teamId = 't1'
  const teams = [
    {
      id: teamId,
      projectId: 'p1',
      name: 'Neon Falcons',
      createdAt: '2026-02-01',
      ownerId: 'u_dasha',
      members: [
        { userId: 'u_dasha', roleKey: 'frontend' },
        { userId: 'u_artyom', roleKey: 'backend' },
        { userId: 'u_sonya', roleKey: 'uiux' },
        { userId: 'u_ilya', roleKey: 'qa' },
        { userId: 'u_mila', roleKey: 'data' }
      ]
    }
  ]

  const columns = [
    { id: 'c_backlog', title: 'Backlog' },
    { id: 'c_todo', title: 'To do' },
    { id: 'c_doing', title: 'In progress' },
    { id: 'c_review', title: 'Review' },
    { id: 'c_done', title: 'Done' }
  ]

  const tasks = [
    {
      id: 'task_1',
      title: 'Собрать дизайн-систему: кнопки, карточки, поля',
      assigneeId: 'u_sonya',
      columnId: 'c_todo',
      order: 10,
      points: 3,
      priority: 'P1'
    },
    {
      id: 'task_2',
      title: 'Сделать страницу кейса + лента обновлений заказчика',
      assigneeId: 'u_dasha',
      columnId: 'c_doing',
      order: 10,
      points: 5,
      priority: 'P0'
    },
    {
      id: 'task_3',
      title: 'Прототип API-структур данных (mock)',
      assigneeId: 'u_artyom',
      columnId: 'c_review',
      order: 10,
      points: 3,
      priority: 'P2'
    },
    {
      id: 'task_4',
      title: 'Чек-лист качества + баг-репорт шаблон',
      assigneeId: 'u_ilya',
      columnId: 'c_todo',
      order: 20,
      points: 2,
      priority: 'P2'
    },
    {
      id: 'task_5',
      title: 'Дашборд прогресса: графики и подсчёт метрик',
      assigneeId: 'u_mila',
      columnId: 'c_backlog',
      order: 10,
      points: 8,
      priority: 'P1'
    },
    {
      id: 'task_6',
      title: 'Готово: каркас роутинга + layout',
      assigneeId: 'u_dasha',
      columnId: 'c_done',
      order: 10,
      points: 2,
      priority: 'P3'
    }
  ]

  return {
    session: {
      isAuthed: true,
      userId: 'u_dasha'
    },
    users,
    projects,
    updates,
    teams,
    kanban: {
      columns,
      tasks
    },
    notifications: [
      { id: nanoid(), at: '2026-02-09', text: 'Заказчик добавил новое обновление к кейсу p1.' },
      { id: nanoid(), at: '2026-02-08', text: 'Вас назначили исполнителем задачи “Страница кейса + лента обновлений”.' }
    ]
  }
}

export const makeMockState = makeInitialState

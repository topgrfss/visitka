/**
 * Все тексты, ссылки и прочие плейсхолдеры сайта.
 * Замените значения на реальные данные — вёрстка тронута не будет.
 */

export const hero = {
  name: "Lockins",
  initials: "L",
  role: "Реклама · Производство · Аудит бизнеса",
  tagline:
    "Мы делаем вывески и наружную рекламу, собираем рекламные конструкции и помогаем бизнесу расти через аудит и внедрение технологий.",
  status: "РЕКЛАМА / ПРОИЗВОДСТВО / 2026",
  note: "ВЫВЕСКИ / РЕКЛАМА / АУДИТ",
  primaryCta: {
    label: "Смотреть направления",
    href: "#services",
  },
  secondaryCta: {
    label: "Telegram",
    href: "https://t.me/reticulumformatio3",
  },
} as const;

export interface Service {
  /** tailwind-классы градиента для фото-плейсхолдера */
  gradient: string;
  icon: "sign" | "factory" | "chart";
  title: string;
  /** ровно две строки описания */
  lines: [string, string];
  tags: string[];
  cta: string;
  href: string;
}

export const services: Service[] = [
  {
    gradient: "from-violet-600/70 via-purple-500/30 to-cyan-500/50",
    icon: "sign",
    title: "Вывески и реклама",
    lines: [
      "Мы делаем вывески, световые короба и объёмные буквы, витрины и интерьерную печать.",
      "Сами замеряем, рисуем макет, согласуем, изготавливаем и монтируем — под ключ.",
    ],
    tags: ["Вывески", "Наружная реклама", "Интерьер"],
    cta: "Открыть направление",
    href: "#/directions/signs",
  },
  {
    gradient: "from-cyan-500/60 via-sky-500/30 to-violet-600/50",
    icon: "factory",
    title: "Рекламное производство",
    lines: [
      "Мы проектируем и изготавливаем объёмные буквы, лайтбоксы, стелы и навигационные стенды.",
      "Своё производство полного цикла: от макета до монтажа.",
    ],
    tags: ["Конструкции", "Свет", "Монтаж"],
    cta: "Открыть направление",
    href: "#/directions/production",
  },
  {
    gradient: "from-fuchsia-600/60 via-violet-500/30 to-cyan-400/40",
    icon: "chart",
    title: "Аудит и технологии",
    lines: [
      "Мы разбираем процессы бизнеса, находим слабые места и решаем, что автоматизировать.",
      "Внедряем инструменты, которые экономят время и ускоряют рост.",
    ],
    tags: ["Аудит", "Автоматизация", "Рост"],
    cta: "Открыть направление",
    href: "#/directions/audit",
  },
];

export const servicesSection = {
  id: "services",
  eyebrow: "Направления",
  title: "Чем я занимаюсь",
  subtitle: "Три направления: реклама, производство и технологии для роста бизнеса.",
} as const;

export interface SmallProject {
  icon: "globe" | "car" | "message";
  title: string;
  line: string;
  href: string;
}

export const otherProjectsSection = {
  id: "projects",
  eyebrow: "Проекты",
  title: "Другие проекты",
} as const;

export const otherProjects: SmallProject[] = [
  {
    icon: "globe",
    title: "lockins.ru",
    line: "Основной сайт и проекты.",
    href: "https://lockins.ru",
  },
  {
    icon: "car",
    title: "bmw.lockins.online",
    line: "Автомобильный проект.",
    href: "https://bmw.lockins.online",
  },
  {
    icon: "message",
    title: "forum.lockins.online",
    line: "Форум и сообщество.",
    href: "https://forum.lockins.online",
  },
];

export const beyondSection = {
  id: "beyond",
  eyebrow: "О подходе",
  title: "Больше, чем реклама",
} as const;

export const beyond = {
  paragraphs: [
    "Мы работаем с вывесками и рекламой полный цикл: замер, макет, производство и монтаж. Один подрядчик на весь путь — без посредников и неожиданных сроков.",
    "Мы работаем с партнёром и параллельно разбираемся в бизнесе заказчиков: аудит процессов, поиск потерь и внедрение инструментов, которые реально экономят время.",
    "Для нас вывеска и технологии работают на одну цель — чтобы клиенту было проще найти вас и купить.",
  ],
  stats: [
    { value: "3", label: "направления работы" },
    { value: "1", label: "подрядчик на весь цикл" },
    { value: "0", label: "посредников между вами и производством" },
    { value: "24/7", label: "на связи в Telegram" },
  ],
} as const;

export const telegramCta = {
  id: "contact",
  title: "Обсудим ваш проект?",
  text: "Расскажите о вывеске, рекламе или бизнесе — мы ответим в Telegram и предложим план действий.",
  buttonLabel: "Написать в Telegram",
  handle: "@reticulumformatio3",
  href: "https://t.me/reticulumformatio3",
} as const;

export interface Social {
  label: string;
  icon: "telegram" | "globe" | "message";
  href: string;
}

export const footer = {
  name: "Lockins",
  year: "2026",
  socials: [
    { label: "Telegram", icon: "telegram", href: "https://t.me/reticulumformatio3" },
    { label: "lockins.ru", icon: "globe", href: "https://lockins.ru" },
    { label: "Форум", icon: "message", href: "https://forum.lockins.online" },
  ] satisfies Social[],
} as const;

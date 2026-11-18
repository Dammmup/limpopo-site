export interface NavLink {
  label: string;
  to: string;
  emoji?: string;
}

export interface NavSection extends NavLink {
  children?: NavLink[];
}

export const navigation: NavSection[] = [
  { label: 'Главная', to: '/', emoji: '🏠' },
  {
    label: 'О детском саде',
    to: '/about',
    emoji: '🏫',
    children: [
      { label: 'Общая информация', to: '/about', emoji: '🌈' },
      { label: 'Руководитель', to: '/about/leader', emoji: '👑' },
      { label: 'Педагогический состав', to: '/about/staff', emoji: '🍎' },
      { label: 'Группы', to: '/about/groups', emoji: '🧸' },
    ],
  },
  {
    label: 'Образование',
    to: '/education',
    emoji: '📚',
    children: [
      { label: 'Образовательная программа', to: '/education', emoji: '🎓' },
      { label: 'Режим дня', to: '/education/routine', emoji: '⏰' },
      { label: 'Расписание', to: '/education/schedule', emoji: '🗓️' },
      { label: 'Методические материалы', to: '/education/materials', emoji: '🧩' },
    ],
  },
  {
    label: 'Документы',
    to: '/documents',
    emoji: '📁',
    children: [
      { label: 'Устав', to: '/documents/charter', emoji: '📜' },
      { label: 'Разрешительные документы', to: '/documents/permits', emoji: '✅' },
      { label: 'Правила', to: '/documents/rules', emoji: '📘' },
      { label: 'Планирование', to: '/documents/planning', emoji: '🗂️' },
    ],
  },
  {
    label: 'Родителям',
    to: '/parents',
    emoji: '👨‍👩‍👧',
    children: [
      { label: 'Приём в детский сад', to: '/parents', emoji: '🎒' },
      { label: 'Необходимые документы', to: '/parents/documents', emoji: '📝' },
      { label: 'Питание', to: '/parents/nutrition', emoji: '🍲' },
      { label: 'FAQ', to: '/parents/faq', emoji: '❓' },
    ],
  },
  { label: 'Новости', to: '/news', emoji: '📰' },
  { label: 'Фотогалерея', to: '/gallery', emoji: '📸' },
  { label: 'Контакты', to: '/contacts', emoji: '📍' },
];

/** Раздел, к которому относится путь (для подменю и хлебных крошек) */
export const findSection = (pathname: string): NavSection | undefined =>
  navigation.find(
    (s) => s.children?.some((c) => c.to === pathname) || (s.to !== '/' && pathname.startsWith(s.to)),
  );

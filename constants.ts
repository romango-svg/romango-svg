import { Brand, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'ГЛАВНАЯ', href: '#hero' },
  { label: 'КОЛЛЕКЦИИ', href: '#brands' },
  { label: 'AI ПРОГНОЗ', href: '#ai-lab' },
];

export const BRANDS_DATA: Brand[] = [
  {
    id: 1,
    name: "CYBER_PUNK",
    description: "Технологичные ткани и неоновые акценты. Одежда для тех, кто живет в будущем.",
    image: "https://picsum.photos/seed/cyber1/600/800",
    tags: ["TECHWEAR", "NEON", "FUTURE"]
  },
  {
    id: 2,
    name: "RAW_CONCRETE",
    description: "Брутализм в моде. Грубые формы, оверсайз и индустриальная эстетика.",
    image: "https://picsum.photos/seed/street2/600/800",
    tags: ["OVERSIZE", "BRUTAL", "GRAYSCALE"]
  },
  {
    id: 3,
    name: "ACID_DROP",
    description: "Взрыв цвета и граффити принты. Для тех, кто не боится быть замеченным.",
    image: "https://picsum.photos/seed/fashion3/600/800",
    tags: ["GRAFFITI", "VIBRANT", "SKATE"]
  },
  {
    id: 4,
    name: "NIGHT_VISION",
    description: "Скрытность и стиль. Полностью черные луки с рефлективными вставками.",
    image: "https://picsum.photos/seed/night4/600/800",
    tags: ["BLACKOUT", "REFLECTIVE", "NIGHT"]
  }
];

export const AI_PROMPTS = [
  "Какие цвета будут в тренде летом 2025?",
  "Придумай образ в стиле Cyberpunk для вечеринки",
  "Топ 3 кроссовок для уличного стиля",
  "Как сочетать оверсайз худи?"
];
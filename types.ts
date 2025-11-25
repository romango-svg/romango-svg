export interface Brand {
  id: number;
  name: string;
  description: string;
  image: string;
  tags: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export enum SectionType {
  HERO = 'hero',
  BRANDS = 'brands',
  AI_LAB = 'ai-lab',
  ABOUT = 'about'
}
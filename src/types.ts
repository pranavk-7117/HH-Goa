export type GeneratorMode = 'PFP_FRAME' | 'BUILDER_CARD' | 'DUAL_BUNDLE';

export type FrameTemplateId = 'cyber_wave' | 'sunset_vibe' | 'hacker_pass' | 'golden_vip' | 'goa_sunburst';

export type BadgeTheme = 'cyan_cyber' | 'sunset_glow' | 'neon_emerald' | 'golden_hour' | 'midnight_purple';

export interface UserBadgeData {
  name: string;
  handle: string;
  role: string;
  builderTitle: string;
  track: string;
  badgeId: string;
  theme: BadgeTheme;
  showHolo: boolean;
  stickers: string[]; // e.g. ['BUILDING AT GOA', 'SHIPPED IT', '10X BUILDER']
}

export interface PhotoTransform {
  zoom: number;
  offsetX: number;
  offsetY: number;
  rotation: number;
  flipH: boolean;
}

export interface SampleAvatar {
  id: string;
  name: string;
  role: string;
  title: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

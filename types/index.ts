export type Category = 'food' | 'drink' | 'condiment' | 'medicine' | 'daily';

export const CATEGORIES: Category[] = ['food', 'drink', 'condiment', 'medicine', 'daily'];

export const CATEGORY_LABELS: Record<Category, string> = {
  food: '食品',
  drink: '飲料',
  condiment: '調味料',
  medicine: '薬',
  daily: '日用品',
};

export const CATEGORY_EMOJI: Record<Category, string> = {
  food: '🍎',
  drink: '🥛',
  condiment: '🧂',
  medicine: '💊',
  daily: '🧴',
};

export type ItemStatus = 'active' | 'consumed' | 'discarded';

export interface Item {
  id: string;
  name: string;
  expiresAt: string; // YYYY-MM-DD
  category: Category;
  photoUri?: string;
  registeredAt: string; // ISO datetime
  consumedAt?: string;
  status: ItemStatus;
  note?: string;
}

export interface NotificationSettings {
  enabled: boolean;
  threeDayBefore: boolean;
  oneDayBefore: boolean;
  onDay: boolean;
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: false,
  threeDayBefore: true,
  oneDayBefore: true,
  onDay: true,
};

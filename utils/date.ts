import { expiryColors } from '../constants/colors';

export const todayYMD = (): string => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};

export const ymdToDate = (ymd: string): Date => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const daysUntil = (ymd: string): number => {
  const target = ymdToDate(ymd);
  const today = ymdToDate(todayYMD());
  const diffMs = target.getTime() - today.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
};

export const formatYMD = (ymd: string): string => {
  const [y, m, d] = ymd.split('-');
  return `${y}/${Number(m)}/${Number(d)}`;
};

export type ExpiryStatus = 'expired' | 'today' | 'soon' | 'watch' | 'fine';

export const expiryStatus = (ymd: string): ExpiryStatus => {
  const days = daysUntil(ymd);
  if (days < 0) return 'expired';
  if (days === 0) return 'today';
  if (days <= 3) return 'soon';
  if (days <= 7) return 'watch';
  return 'fine';
};

export const expiryLabel = (ymd: string): string => {
  const days = daysUntil(ymd);
  if (days < 0) return `${Math.abs(days)}日超過`;
  if (days === 0) return '今日中';
  return `あと${days}日`;
};

export const expiryColor = (ymd: string) => {
  return expiryColors[expiryStatus(ymd)];
};

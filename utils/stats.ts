import { Item } from '../types';

export interface MonthlyStats {
  total: number;
  consumed: number;
  rate: number; // 0-100
}

export const monthlyStats = (items: Item[], yearMonth?: string): MonthlyStats => {
  const ym = yearMonth ?? new Date().toISOString().slice(0, 7);
  const inMonth = items.filter((it) => {
    const ref = it.consumedAt ?? it.registeredAt;
    return ref.startsWith(ym) && (it.status === 'consumed' || it.status === 'discarded');
  });
  const consumed = inMonth.filter((it) => it.status === 'consumed').length;
  const total = inMonth.length;
  const rate = total === 0 ? 0 : Math.round((consumed / total) * 100);
  return { total, consumed, rate };
};

export const consumedThisMonth = (items: Item[]): number => {
  const ym = new Date().toISOString().slice(0, 7);
  return items.filter(
    (it) => it.status === 'consumed' && (it.consumedAt ?? '').startsWith(ym),
  ).length;
};

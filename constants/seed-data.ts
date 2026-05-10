import { Item } from '../types';

const today = new Date();
const addDays = (n: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
const isoNow = () => new Date().toISOString();

export const SEED_ITEMS: Item[] = [
  {
    id: 'seed-1',
    name: '牛乳 (低脂肪)',
    expiresAt: addDays(2),
    category: 'drink',
    registeredAt: isoNow(),
    status: 'active',
  },
  {
    id: 'seed-2',
    name: '卵 (10個入り)',
    expiresAt: addDays(5),
    category: 'food',
    registeredAt: isoNow(),
    status: 'active',
  },
  {
    id: 'seed-3',
    name: '食パン',
    expiresAt: addDays(1),
    category: 'food',
    registeredAt: isoNow(),
    status: 'active',
  },
  {
    id: 'seed-4',
    name: 'ヨーグルト',
    expiresAt: addDays(7),
    category: 'food',
    registeredAt: isoNow(),
    status: 'active',
  },
  {
    id: 'seed-5',
    name: 'コーヒー豆',
    expiresAt: addDays(30),
    category: 'drink',
    registeredAt: isoNow(),
    status: 'active',
  },
];

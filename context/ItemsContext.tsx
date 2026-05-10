import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED_ITEMS } from '../constants/seed-data';
import { DEFAULT_NOTIFICATION_SETTINGS, Item, NotificationSettings } from '../types';

const ITEMS_KEY = '@edk:items';
const SETTINGS_KEY = '@edk:notification_settings';
const FIRST_LAUNCH_KEY = '@edk:first_launch_done';

type AddItemInput = Omit<Item, 'id' | 'registeredAt' | 'status'>;

interface ItemsContextValue {
  items: Item[];
  loading: boolean;
  addItem: (input: AddItemInput) => Promise<Item>;
  updateItem: (id: string, patch: Partial<Item>) => Promise<void>;
  consumeItem: (id: string) => Promise<void>;
  discardItem: (id: string) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
  settings: NotificationSettings;
  updateSettings: (patch: Partial<NotificationSettings>) => Promise<void>;
}

const ItemsContext = createContext<ItemsContextValue | null>(null);

const generateId = () => `it_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const ItemsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>(DEFAULT_NOTIFICATION_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const firstLaunch = await AsyncStorage.getItem(FIRST_LAUNCH_KEY);
        if (!firstLaunch) {
          await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(SEED_ITEMS));
          await AsyncStorage.setItem(FIRST_LAUNCH_KEY, '1');
          setItems(SEED_ITEMS);
        } else {
          const raw = await AsyncStorage.getItem(ITEMS_KEY);
          setItems(raw ? JSON.parse(raw) : []);
        }
        const sraw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (sraw) setSettings({ ...DEFAULT_NOTIFICATION_SETTINGS, ...JSON.parse(sraw) });
      } catch (err) {
        console.warn('Failed to load items', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const persist = useCallback(async (next: Item[]) => {
    setItems(next);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(next));
  }, []);

  const addItem = useCallback(
    async (input: AddItemInput): Promise<Item> => {
      const newItem: Item = {
        id: generateId(),
        registeredAt: new Date().toISOString(),
        status: 'active',
        ...input,
      };
      const next = [newItem, ...items];
      await persist(next);
      return newItem;
    },
    [items, persist],
  );

  const updateItem = useCallback(
    async (id: string, patch: Partial<Item>) => {
      const next = items.map((it) => (it.id === id ? { ...it, ...patch } : it));
      await persist(next);
    },
    [items, persist],
  );

  const consumeItem = useCallback(
    async (id: string) => {
      const next = items.map((it) =>
        it.id === id ? { ...it, status: 'consumed' as const, consumedAt: new Date().toISOString() } : it,
      );
      await persist(next);
    },
    [items, persist],
  );

  const discardItem = useCallback(
    async (id: string) => {
      const next = items.map((it) =>
        it.id === id ? { ...it, status: 'discarded' as const, consumedAt: new Date().toISOString() } : it,
      );
      await persist(next);
    },
    [items, persist],
  );

  const deleteItem = useCallback(
    async (id: string) => {
      const next = items.filter((it) => it.id !== id);
      await persist(next);
    },
    [items, persist],
  );

  const clearAll = useCallback(async () => {
    await AsyncStorage.multiRemove([ITEMS_KEY, FIRST_LAUNCH_KEY]);
    setItems([]);
  }, []);

  const updateSettings = useCallback(
    async (patch: Partial<NotificationSettings>) => {
      const next = { ...settings, ...patch };
      setSettings(next);
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    },
    [settings],
  );

  const value = useMemo<ItemsContextValue>(
    () => ({
      items,
      loading,
      addItem,
      updateItem,
      consumeItem,
      discardItem,
      deleteItem,
      clearAll,
      settings,
      updateSettings,
    }),
    [items, loading, addItem, updateItem, consumeItem, discardItem, deleteItem, clearAll, settings, updateSettings],
  );

  return <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>;
};

export const useItems = () => {
  const ctx = useContext(ItemsContext);
  if (!ctx) throw new Error('useItems must be used within ItemsProvider');
  return ctx;
};

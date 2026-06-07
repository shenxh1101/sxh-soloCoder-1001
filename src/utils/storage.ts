import type { Product, StyleSettings, Assets, HistoryRecord } from '@/types';

const STORAGE_KEYS = {
  PRODUCTS: 'coffee-menu-products',
  STYLE: 'coffee-menu-style',
  ASSETS: 'coffee-menu-assets',
  HISTORY: 'coffee-menu-history',
};

const MAX_HISTORY_COUNT = 5;

export const loadFromStorage = <T,>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const saveToStorage = <T,>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Failed to save to storage:', error);
  }
};

export const loadProducts = (): Product[] => {
  return loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, []);
};

export const saveProducts = (products: Product[]): void => {
  saveToStorage(STORAGE_KEYS.PRODUCTS, products);
};

export const loadStyle = (defaultStyle: StyleSettings): StyleSettings => {
  return loadFromStorage<StyleSettings>(STORAGE_KEYS.STYLE, defaultStyle);
};

export const saveStyle = (style: StyleSettings): void => {
  saveToStorage(STORAGE_KEYS.STYLE, style);
};

export const loadAssets = (defaultAssets: Assets): Assets => {
  return loadFromStorage<Assets>(STORAGE_KEYS.ASSETS, defaultAssets);
};

export const saveAssets = (assets: Assets): void => {
  saveToStorage(STORAGE_KEYS.ASSETS, assets);
};

export const loadHistory = (): HistoryRecord[] => {
  return loadFromStorage<HistoryRecord[]>(STORAGE_KEYS.HISTORY, []);
};

export const saveHistory = (history: HistoryRecord[]): void => {
  const trimmedHistory = history.slice(0, MAX_HISTORY_COUNT);
  saveToStorage(STORAGE_KEYS.HISTORY, trimmedHistory);
};

export const addToHistory = (record: HistoryRecord): HistoryRecord[] => {
  const history = loadHistory();
  const newHistory = [record, ...history].slice(0, MAX_HISTORY_COUNT);
  saveHistory(newHistory);
  return newHistory;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
};

export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

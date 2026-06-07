import { create } from 'zustand';
import type { MenuState, Product, StyleSettings, Assets, PreviewMode, HistoryRecord } from '@/types';
import { DEFAULT_STYLE, DEFAULT_ASSETS, DEMO_PRODUCTS } from '@/types';
import {
  loadProducts,
  saveProducts,
  loadStyle,
  saveStyle,
  loadAssets,
  saveAssets,
  loadHistory,
  saveHistory,
  generateId,
} from '@/utils/storage';

const getInitialProducts = (): Product[] => {
  const saved = loadProducts();
  return saved.length > 0 ? saved : [...DEMO_PRODUCTS];
};

export const useMenuStore = create<MenuState>((set, get) => ({
  products: getInitialProducts(),
  style: loadStyle(DEFAULT_STYLE),
  assets: loadAssets(DEFAULT_ASSETS),
  history: loadHistory(),
  previewMode: 'phone',

  addProduct: (product) => {
    const newProduct: Product = {
      ...product,
      id: generateId(),
      sortOrder: get().products.length,
    };
    const products = [...get().products, newProduct];
    set({ products });
    saveProducts(products);
  },

  updateProduct: (id, updates) => {
    const products = get().products.map((p) =>
      p.id === id ? { ...p, ...updates } : p
    );
    set({ products });
    saveProducts(products);
  },

  deleteProduct: (id) => {
    const products = get().products
      .filter((p) => p.id !== id)
      .map((p, index) => ({ ...p, sortOrder: index }));
    set({ products });
    saveProducts(products);
  },

  reorderProducts: (startIndex, endIndex) => {
    const products = [...get().products];
    const [removed] = products.splice(startIndex, 1);
    products.splice(endIndex, 0, removed);
    const reordered = products.map((p, index) => ({ ...p, sortOrder: index }));
    set({ products: reordered });
    saveProducts(reordered);
  },

  updateStyle: (style) => {
    const newStyle = { ...get().style, ...style };
    set({ style: newStyle });
    saveStyle(newStyle);
  },

  updateAssets: (assets) => {
    const newAssets = { ...get().assets, ...assets };
    set({ assets: newAssets });
    saveAssets(newAssets);
  },

  setPreviewMode: (mode: PreviewMode) => {
    set({ previewMode: mode });
  },

  saveToHistory: (thumbnail) => {
    const { products, style, assets } = get();
    const record: HistoryRecord = {
      id: generateId(),
      name: `${assets.shopName} - ${new Date().toLocaleDateString('zh-CN')}`,
      createdAt: Date.now(),
      products: [...products],
      style: { ...style },
      assets: { ...assets },
      thumbnail,
    };

    const history = [record, ...get().history].slice(0, 5);
    set({ history });
    saveHistory(history);
  },

  loadFromHistory: (id) => {
    const record = get().history.find((h) => h.id === id);
    if (record) {
      set({
        products: [...record.products],
        style: { ...record.style },
        assets: { ...record.assets },
      });
      saveProducts(record.products);
      saveStyle(record.style);
      saveAssets(record.assets);
    }
  },

  deleteHistory: (id) => {
    const history = get().history.filter((h) => h.id !== id);
    set({ history });
    saveHistory(history);
  },
}));

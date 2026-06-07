export interface Product {
  id: string;
  name: string;
  category: 'coffee' | 'tea' | 'juice' | 'dessert' | 'other';
  size: 'small' | 'medium' | 'large' | 'custom';
  customSize?: string;
  temperature: 'hot' | 'iced' | 'both';
  price: number;
  tags: string[];
  allergens: string[];
  isSoldOut: boolean;
  description?: string;
  sortOrder: number;
}

export type TemplateType = 'blackboard' | 'minimal' | 'festival';

export type PreviewMode = 'phone' | 'print';

export type FontSize = 'small' | 'medium' | 'large';

export interface StyleSettings {
  template: TemplateType;
  primaryColor: string;
  secondaryColor: string;
  fontSize: FontSize;
  fontFamily: string;
  showPrice: boolean;
  showIcons: boolean;
}

export interface Assets {
  logo?: string;
  qrCode?: string;
  shopName: string;
  shopSlogan: string;
}

export interface HistoryRecord {
  id: string;
  name: string;
  createdAt: number;
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  thumbnail?: string;
}

export interface MenuState {
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  history: HistoryRecord[];
  previewMode: PreviewMode;
  addProduct: (product: Omit<Product, 'id' | 'sortOrder'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  reorderProducts: (startIndex: number, endIndex: number) => void;
  updateStyle: (style: Partial<StyleSettings>) => void;
  updateAssets: (assets: Partial<Assets>) => void;
  setPreviewMode: (mode: PreviewMode) => void;
  saveToHistory: (thumbnail?: string) => void;
  loadFromHistory: (id: string) => void;
  deleteHistory: (id: string) => void;
}

export const CATEGORY_OPTIONS = [
  { value: 'coffee', label: '咖啡' },
  { value: 'tea', label: '茶饮' },
  { value: 'juice', label: '果汁' },
  { value: 'dessert', label: '甜点' },
  { value: 'other', label: '其他' },
];

export const SIZE_OPTIONS = [
  { value: 'small', label: '小杯' },
  { value: 'medium', label: '中杯' },
  { value: 'large', label: '大杯' },
  { value: 'custom', label: '自定义' },
];

export const TEMPERATURE_OPTIONS = [
  { value: 'hot', label: '热饮' },
  { value: 'iced', label: '冰饮' },
  { value: 'both', label: '冷热皆宜' },
];

export const TEMPLATE_OPTIONS = [
  { value: 'blackboard', label: '黑板风格', description: '经典粉笔字效果' },
  { value: 'minimal', label: '极简风格', description: '简洁优雅的排版' },
  { value: 'festival', label: '节日风格', description: '喜庆节日氛围' },
];

export const FONT_SIZE_OPTIONS = [
  { value: 'small', label: '小' },
  { value: 'medium', label: '中' },
  { value: 'large', label: '大' },
];

export const DEFAULT_TAGS = ['招牌', '新品', '热销', '推荐', '限定', '特价'];
export const DEFAULT_ALLERGENS = ['乳制品', '咖啡因', '坚果', '麸质', '大豆', '鸡蛋'];

export const DEFAULT_STYLE: StyleSettings = {
  template: 'minimal',
  primaryColor: '#3E2723',
  secondaryColor: '#FF8A65',
  fontSize: 'medium',
  fontFamily: "'Noto Sans SC', sans-serif",
  showPrice: true,
  showIcons: true,
};

export const DEFAULT_ASSETS: Assets = {
  shopName: '醇香咖啡',
  shopSlogan: '每一杯，都是用心之作',
};

export const DEMO_PRODUCTS: Product[] = [
  {
    id: '1',
    name: '拿铁咖啡',
    category: 'coffee',
    size: 'medium',
    temperature: 'both',
    price: 28,
    tags: ['招牌', '热销'],
    allergens: ['乳制品', '咖啡因'],
    isSoldOut: false,
    description: '意式浓缩与牛奶的完美融合',
    sortOrder: 0,
  },
  {
    id: '2',
    name: '美式咖啡',
    category: 'coffee',
    size: 'large',
    temperature: 'both',
    price: 22,
    tags: ['经典'],
    allergens: ['咖啡因'],
    isSoldOut: false,
    description: '纯粹的咖啡香，醒神首选',
    sortOrder: 1,
  },
  {
    id: '3',
    name: '抹茶拿铁',
    category: 'tea',
    size: 'medium',
    temperature: 'both',
    price: 30,
    tags: ['新品', '推荐'],
    allergens: ['乳制品'],
    isSoldOut: false,
    description: '来自宇治的抹茶，香气馥郁',
    sortOrder: 2,
  },
  {
    id: '4',
    name: '百香果气泡水',
    category: 'juice',
    size: 'medium',
    temperature: 'iced',
    price: 26,
    tags: ['限定', '特价'],
    allergens: [],
    isSoldOut: false,
    description: '夏日清凉，酸甜可口',
    sortOrder: 3,
  },
  {
    id: '5',
    name: '提拉米苏',
    category: 'dessert',
    size: 'custom',
    customSize: '1份',
    temperature: 'iced',
    price: 35,
    tags: ['招牌'],
    allergens: ['乳制品', '鸡蛋', '咖啡因'],
    isSoldOut: false,
    description: '意式经典甜点，入口即化',
    sortOrder: 4,
  },
  {
    id: '6',
    name: '焦糖玛奇朵',
    category: 'coffee',
    size: 'large',
    temperature: 'hot',
    price: 32,
    tags: ['热销', '推荐'],
    allergens: ['乳制品', '咖啡因'],
    isSoldOut: true,
    description: '香甜焦糖与浓郁咖啡',
    sortOrder: 5,
  },
];

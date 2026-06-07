## 1. 架构设计

```mermaid
graph TD
    A["浏览器"] --> B["React 18 前端应用"]
    B --> C["Zustand 状态管理"]
    B --> D["本地存储 LocalStorage"]
    B --> E["html2canvas 截图导出"]
    B --> F["jsPDF PDF生成"]
    B --> G["Lucide React 图标库"]
    
    subgraph "组件分层"
        H["页面组件"] --> I["功能组件"]
        I --> J["基础UI组件"]
    end
    
    subgraph "数据层"
        K["商品数据"]
        L["模板配置"]
        M["样式设置"]
        N["素材数据(logo/二维码)"]
        O["历史记录"]
    end
```

## 2. 技术描述
- **前端框架**：React@18 + TypeScript@5
- **构建工具**：Vite@5
- **样式方案**：TailwindCSS@3
- **状态管理**：Zustand@4
- **路由管理**：React Router DOM@6（单页应用，无需多路由）
- **图标库**：Lucide React
- **导出功能**：
  - html2canvas：将DOM转换为Canvas图片
  - jsPDF：生成PDF文件
- **拖拽排序**：@dnd-kit/core + @dnd-kit/sortable
- **数据持久化**：LocalStorage API

## 3. 目录结构

```
src/
├── components/          # 组件目录
│   ├── editor/         # 商品编辑组件
│   │   ├── ProductForm.tsx
│   │   ├── ProductItem.tsx
│   │   └── ProductList.tsx
│   ├── template/       # 版式选择组件
│   │   ├── TemplateSelector.tsx
│   │   ├── StyleSettings.tsx
│   │   └── AssetUploader.tsx
│   ├── preview/        # 预览组件
│   │   ├── PreviewContainer.tsx
│   │   ├── PhonePreview.tsx
│   │   ├── PrintPreview.tsx
│   │   └── templates/
│   │       ├── BlackboardTemplate.tsx
│   │       ├── MinimalTemplate.tsx
│   │       └── FestivalTemplate.tsx
│   ├── export/         # 导出组件
│   │   └── ExportButtons.tsx
│   ├── history/        # 历史记录组件
│   │   └── HistoryPanel.tsx
│   └── ui/             # 基础UI组件
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Slider.tsx
│       └── Card.tsx
├── store/              # 状态管理
│   └── useMenuStore.ts
├── types/              # 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   ├── export.ts       # 导出相关工具
│   ├── storage.ts      # 本地存储工具
│   └── template.ts     # 模板相关工具
├── hooks/              # 自定义Hooks
│   └── useLocalStorage.ts
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 4. 数据模型

### 4.1 TypeScript 类型定义

```typescript
// 商品项
interface Product {
  id: string;
  name: string;           // 饮品名称
  category: 'coffee' | 'tea' | 'juice' | 'dessert' | 'other';
  size: 'small' | 'medium' | 'large' | 'custom';
  customSize?: string;    // 自定义规格
  temperature: 'hot' | 'iced' | 'both';
  price: number;          // 价格
  tags: string[];         // 推荐标签
  allergens: string[];    // 过敏提示
  isSoldOut: boolean;     // 售罄状态
  description?: string;   // 描述
  sortOrder: number;      // 排序
}

// 模板类型
type TemplateType = 'blackboard' | 'minimal' | 'festival';

// 预览模式
type PreviewMode = 'phone' | 'print';

// 样式设置
interface StyleSettings {
  template: TemplateType;
  primaryColor: string;
  secondaryColor: string;
  fontSize: 'small' | 'medium' | 'large';
  fontFamily: string;
  showPrice: boolean;
  showIcons: boolean;
}

// 素材
interface Assets {
  logo?: string;          // base64图片数据
  qrCode?: string;        // base64图片数据
  shopName: string;
  shopSlogan: string;
}

// 历史记录
interface HistoryRecord {
  id: string;
  name: string;
  createdAt: number;
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  thumbnail?: string;     // 预览图base64
}

// 应用状态
interface MenuState {
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  history: HistoryRecord[];
  previewMode: PreviewMode;
  // actions
  addProduct: (product: Omit<Product, 'id' | 'sortOrder'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  reorderProducts: (startIndex: number, endIndex: number) => void;
  updateStyle: (style: Partial<StyleSettings>) => void;
  updateAssets: (assets: Partial<Assets>) => void;
  setPreviewMode: (mode: PreviewMode) => void;
  saveToHistory: () => void;
  loadFromHistory: (id: string) => void;
  deleteHistory: (id: string) => void;
}
```

### 4.2 本地存储键名
- `coffee-menu-products`: 商品数据
- `coffee-menu-style`: 样式设置
- `coffee-menu-assets`: 素材数据
- `coffee-menu-history`: 历史记录（最多5条）

## 5. 核心功能实现方案

### 5.1 商品编辑模块
- 使用表单组件收集商品信息
- 拖拽排序使用@dnd-kit实现
- 实时更新store中的商品列表

### 5.2 版式选择模块
- 预设3种模板：黑板、极简、节日
- 使用颜色选择器组件选择主色调
- 字体大小滑块调整
- 文件上传使用FileReader API转为base64存储

### 5.3 预览导出模块
- 实时预览根据当前选择的模板渲染
- 手机竖版比例：9:16
- 打印横版比例：3:2（A4横版）
- 导出PNG：使用html2canvas将预览DOM转为Canvas，再导出为PNG
- 导出PDF：使用html2canvas截图后，通过jsPDF生成PDF文件

### 5.4 素材管理模块
- 自动保存：每次导出时自动保存到历史记录
- 手动保存：提供保存按钮
- 最多保留5条历史记录，超过时自动删除最早的
- 恢复功能：点击历史记录可恢复所有数据
```
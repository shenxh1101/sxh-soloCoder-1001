import { useRef } from 'react';
import { Coffee } from 'lucide-react';
import { ProductList } from '@/components/editor/ProductList';
import { TemplateSelector } from '@/components/template/TemplateSelector';
import { StyleSettings } from '@/components/template/StyleSettings';
import { AssetUploader } from '@/components/template/AssetUploader';
import { PreviewContainer } from '@/components/preview/PreviewContainer';
import { ExportButtons } from '@/components/export/ExportButtons';
import { HistoryPanel } from '@/components/history/HistoryPanel';

function App() {
  const previewRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-stone-100">
      <header className="bg-white/80 backdrop-blur-md border-b border-stone-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3E2723] to-[#5D4037] flex items-center justify-center shadow-lg">
              <Coffee className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#3E2723]">咖啡店价目牌制作工具</h1>
              <p className="text-sm text-stone-500">快速制作每日价目牌和促销图</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 space-y-6">
            <ProductList />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <PreviewContainer innerRef={previewRef} />
          </div>

          <div className="lg:col-span-4 space-y-6">
            <TemplateSelector />
            <StyleSettings />
            <AssetUploader />
            <ExportButtons previewRef={previewRef} />
            <HistoryPanel />
          </div>
        </div>
      </main>

      <footer className="mt-12 py-6 border-t border-stone-200 bg-white/50">
        <div className="max-w-[1800px] mx-auto px-6 text-center text-sm text-stone-500">
          <p>☕ 咖啡店价目牌制作工具 · 数据保存在本地浏览器中</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

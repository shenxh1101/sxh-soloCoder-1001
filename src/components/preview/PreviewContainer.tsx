import { Smartphone, Printer } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useMenuStore } from '@/store/useMenuStore';
import { BlackboardTemplate } from './templates/BlackboardTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { FestivalTemplate } from './templates/FestivalTemplate';

interface PreviewContainerProps {
  innerRef: React.RefObject<HTMLDivElement | null>;
}

export function PreviewContainer({ innerRef }: PreviewContainerProps) {
  const { products, style, assets, previewMode, setPreviewMode } = useMenuStore();

  const renderTemplate = (mode: 'phone' | 'print') => {
    switch (style.template) {
      case 'blackboard':
        return (
          <BlackboardTemplate
            products={products}
            style={style}
            assets={assets}
            mode={mode}
          />
        );
      case 'minimal':
        return (
          <MinimalTemplate
            products={products}
            style={style}
            assets={assets}
            mode={mode}
          />
        );
      case 'festival':
        return (
          <FestivalTemplate
            products={products}
            style={style}
            assets={assets}
            mode={mode}
          />
        );
    }
  };

  const getPreviewDimensions = () => {
    if (previewMode === 'phone') {
      return (
        <div className="relative mx-auto" style={{ width: '320px', height: '568px' }}>
          <div className="absolute inset-0 rounded-[40px] bg-stone-800 rounded-3xl shadow-2xl p-3">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-stone-900 rounded-b-2xl z-10" />
            <div className="absolute top-3 left-3 right-3 bottom-3 bg-white rounded-2xl overflow-hidden">
              <div className="w-full h-full overflow-hidden" ref={innerRef}>
                {renderTemplate('phone')}
              </div>
            </div>
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-stone-600 rounded-full" />
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-stone-500">手机竖版预览 (9:16)</p>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex flex-col items-center">
          <div
            className="relative shadow-2xl rounded-lg overflow-hidden"
            style={{ width: '560px', height: '372px' }}
          >
            <div className="absolute top-2 left-2 flex gap-1.5 z-10">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="w-full h-full pt-6" ref={innerRef}>
              {renderTemplate('print')}
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-stone-500">打印横版预览 (3:2)</p>
          </div>
        </div>
      );
    }
  };

  return (
    <Card
      title="实时预览"
      description="查看不同版式效果，支持手机和打印两种模式"
    >
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setPreviewMode('phone')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            previewMode === 'phone'
              ? 'bg-[#3E2723] text-white shadow-md'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          <Smartphone className="w-4 h-4" />
          手机竖版
        </button>
        <button
          onClick={() => setPreviewMode('print')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            previewMode === 'print'
              ? 'bg-[#3E2723] text-white shadow-md'
              : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
          }`}
        >
          <Printer className="w-4 h-4" />
          打印横版
        </button>
      </div>

      <div className="flex justify-center items-center py-4 bg-gradient-to-br from-stone-100 to-stone-50 rounded-xl min-h-[500px]">
        {products.length === 0 ? (
          <div className="text-center text-stone-500">
            <p className="text-4xl mb-2">☕</p>
            <p>请先添加饮品</p>
          </div>
        ) : (
          getPreviewDimensions()
        )}
      </div>
    </Card>
  );
}

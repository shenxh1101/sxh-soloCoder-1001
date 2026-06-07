import { Card } from '@/components/ui/Card';
import { useMenuStore } from '@/store/useMenuStore';
import { TEMPLATE_OPTIONS } from '@/types';
import { Check } from 'lucide-react';

export function TemplateSelector() {
  const { style, updateStyle } = useMenuStore();

  const getTemplatePreview = (template: string) => {
    switch (template) {
      case 'blackboard':
        return (
          <div className="w-full h-24 rounded-lg bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
            <span className="text-[#f5f5dc] font-serif text-lg">黑板风格</span>
          </div>
        );
      case 'minimal':
        return (
          <div className="w-full h-24 rounded-lg bg-white border-2 border-stone-200 flex items-center justify-center">
            <span className="text-stone-800 font-sans text-lg">极简风格</span>
          </div>
        );
      case 'festival':
        return (
          <div className="w-full h-24 rounded-lg bg-gradient-to-br from-[#fff5e6] to-[#ffe4cc] flex items-center justify-center">
            <span className="text-[#8B0000] font-serif text-lg">节日风格 🎉</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card title="选择模板" description="选择您喜欢的价目牌风格">
      <div className="grid grid-cols-3 gap-3">
        {TEMPLATE_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => updateStyle({ template: option.value as any })}
            className={`relative rounded-lg overflow-hidden transition-all hover:scale-105 ${
              style.template === option.value
                ? 'ring-2 ring-[#FF8A65] ring-offset-2'
                : 'hover:shadow-md'
            }`}
          >
            {getTemplatePreview(option.value)}
            <div className="p-2 text-center">
              <p className="text-sm font-medium text-stone-800">{option.label}</p>
              <p className="text-xs text-stone-500">{option.description}</p>
            </div>
            {style.template === option.value && (
              <div className="absolute top-2 right-2 w-6 h-6 bg-[#FF8A65] rounded-full flex items-center justify-center">
                <Check className="w-4 h-4 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </Card>
  );
}

import { Card } from '@/components/ui/Card';
import { useMenuStore } from '@/store/useMenuStore';
import { FONT_SIZE_OPTIONS } from '@/types';

export function StyleSettings() {
  const { style, updateStyle } = useMenuStore();

  const presetColors = [
    { primary: '#3E2723', secondary: '#FF8A65', name: '咖啡棕' },
    { primary: '#1B5E20', secondary: '#81C784', name: '抹茶绿' },
    { primary: '#B71C1C', secondary: '#EF9A9A', name: '浆果红' },
    { primary: '#0D47A1', secondary: '#64B5F6', name: '深海蓝' },
    { primary: '#4A148C', secondary: '#BA68C8', name: '神秘紫' },
    { primary: '#E65100', secondary: '#FFCC80', name: '日落橙' },
  ];

  return (
    <Card title="样式调整" description="自定义您的价目牌样式">
      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            字体大小
          </label>
          <div className="flex gap-2">
            {FONT_SIZE_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => updateStyle({ fontSize: option.value as any })}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  style.fontSize === option.value
                    ? 'bg-[#3E2723] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            预设配色
          </label>
          <div className="grid grid-cols-3 gap-2">
            {presetColors.map((color, index) => (
              <button
                key={index}
                onClick={() =>
                  updateStyle({
                    primaryColor: color.primary,
                    secondaryColor: color.secondary,
                  })
                }
                className={`p-2 rounded-lg border-2 transition-all ${
                  style.primaryColor === color.primary
                    ? 'border-[#FF8A65]'
                    : 'border-transparent hover:border-stone-300'
                }`}
              >
                <div className="flex gap-1 mb-1">
                  <div
                    className="w-1/2 h-6 rounded"
                    style={{ backgroundColor: color.primary }}
                  />
                  <div
                    className="w-1/2 h-6 rounded"
                    style={{ backgroundColor: color.secondary }}
                  />
                </div>
                <p className="text-xs text-center text-stone-600">{color.name}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              主色调
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={style.primaryColor}
                onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer border-0"
              />
              <input
                type="text"
                value={style.primaryColor}
                onChange={(e) => updateStyle({ primaryColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-sm font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              强调色
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={style.secondaryColor}
                onChange={(e) => updateStyle({ secondaryColor: e.target.value })}
                className="w-10 h-10 rounded-lg cursor-pointer border-0"
              />
              <input
                type="text"
                value={style.secondaryColor}
                onChange={(e) => updateStyle({ secondaryColor: e.target.value })}
                className="flex-1 px-3 py-2 rounded-lg border border-stone-300 text-sm font-mono"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={style.showPrice}
              onChange={(e) => updateStyle({ showPrice: e.target.checked })}
              className="w-5 h-5 rounded border-stone-300 text-[#FF8A65] focus:ring-[#FF8A65]"
            />
            <span className="text-sm text-stone-700">显示价格</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={style.showIcons}
              onChange={(e) => updateStyle({ showIcons: e.target.checked })}
              className="w-5 h-5 rounded border-stone-300 text-[#FF8A65] focus:ring-[#FF8A65]"
            />
            <span className="text-sm text-stone-700">显示图标</span>
          </label>
        </div>
      </div>
    </Card>
  );
}

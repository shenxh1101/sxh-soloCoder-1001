import type { Product, StyleSettings, Assets, FontSize } from '@/types';
import { getSizeLabel, getTemperatureIcon, getCategoryIcon, getFontSizeValue } from '@/utils/template';

interface FestivalTemplateProps {
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  mode: 'phone' | 'print';
}

export function FestivalTemplate({ products, style, assets, mode }: FestivalTemplateProps) {
  const fontSize = getFontSizeValue(style.fontSize);
  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder);

  const containerClass = mode === 'phone'
    ? 'w-full h-full p-4'
    : 'w-full h-full p-8';

  return (
    <div
      className={`${containerClass} overflow-hidden`}
      style={{
        background: 'linear-gradient(135deg, #fff5e6 0%, #ffe4cc 50%, #ffd6b3 100%)',
        fontFamily: "'Noto Serif SC', serif",
        position: 'relative',
      }}
    >
      <div
        className="absolute top-0 left-0 w-20 h-20 opacity-20"
        style={{
          background: `radial-gradient(circle, ${style.secondaryColor} 0%, transparent 70%)`,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-24 h-24 opacity-20"
        style={{
          background: `radial-gradient(circle, ${style.secondaryColor} 0%, transparent 70%)`,
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext x='10' y='20' font-size='15' opacity='0.1'%3E🎊%3C/text%3E%3Ctext x='70' y='40' font-size='12' opacity='0.1'%3E🎉%3C/text%3E%3Ctext x='20' y='70' font-size='14' opacity='0.1'%3E✨%3C/text%3E%3Ctext x='80' y='85' font-size='10' opacity='0.1'%3E🎁%3C/text%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px',
        }}
      />

      <div className="relative z-10">
        <div
          className="text-center mb-5 p-4 rounded-xl"
          style={{
            background: `linear-gradient(135deg, ${style.primaryColor}10 0%, ${style.secondaryColor}15 100%)`,
            border: `2px solid ${style.secondaryColor}`,
            position: 'relative',
          }}
        >
          <div
            className="absolute -top-2 -left-2 text-xl"
            style={{ transform: 'rotate(-15deg)' }}
          >
            🎊
          </div>
          <div
            className="absolute -top-2 -right-2 text-xl"
            style={{ transform: 'rotate(15deg)' }}
          >
            🎉
          </div>

          {assets.logo && (
            <img
              src={assets.logo}
              alt="Logo"
              className={mode === 'phone' ? 'w-12 h-12 mx-auto mb-2 object-contain' : 'w-16 h-16 mx-auto mb-3 object-contain'}
            />
          )}
          <h1
            className="font-bold"
            style={{
              color: style.primaryColor,
              fontSize: mode === 'phone' ? fontSize.title : `calc(${fontSize.title} * 1.3)`,
              textShadow: `2px 2px 0 ${style.secondaryColor}30`,
            }}
          >
            {assets.shopName}
          </h1>
          <p
            className="mt-1 font-medium"
            style={{
              color: style.secondaryColor,
              fontSize: fontSize.base,
            }}
          >
            ✨ {assets.shopSlogan} ✨
          </p>
        </div>

        <div className="space-y-3">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className={`p-3 rounded-lg transition-all ${
                product.isSoldOut ? 'opacity-50 bg-stone-100' : 'bg-white/70 hover:bg-white'
              }`}
              style={{
                borderLeft: `4px solid ${style.secondaryColor}`,
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {style.showIcons && (
                      <span style={{ fontSize: fontSize.base }}>
                        {getCategoryIcon(product.category)}
                      </span>
                    )}
                    <h3
                      className="font-bold"
                      style={{
                        color: style.primaryColor,
                        fontSize: fontSize.title,
                        textDecoration: product.isSoldOut ? 'line-through' : 'none',
                      }}
                    >
                      {product.name}
                    </h3>
                    {style.showIcons && (
                      <span style={{ fontSize: fontSize.base }}>
                        {getTemperatureIcon(product.temperature)}
                      </span>
                    )}
                    {product.isSoldOut && (
                      <span
                        className="px-2 py-0.5 rounded text-xs font-bold"
                        style={{ backgroundColor: '#fee2e2', color: '#dc2626' }}
                      >
                        已售罄
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span
                      style={{
                        color: style.primaryColor,
                        opacity: 0.7,
                        fontSize: fontSize.base,
                      }}
                    >
                      {getSizeLabel(product.size, product.customSize)}
                    </span>

                    {product.tags.length > 0 && (
                      <div className="flex gap-1">
                        {product.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full font-bold"
                            style={{
                              background: `linear-gradient(135deg, ${style.secondaryColor} 0%, ${style.primaryColor} 100%)`,
                              color: '#fff',
                              fontSize: '10px',
                            }}
                          >
                            🏷️ {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {product.description && (
                    <p
                      className="mt-2 italic"
                      style={{
                        color: style.primaryColor,
                        opacity: 0.7,
                        fontSize: `calc(${fontSize.base} * 0.9)`,
                      }}
                    >
                      "{product.description}"
                    </p>
                  )}

                  {product.allergens.length > 0 && (
                    <p
                      className="mt-1 text-red-500 font-medium"
                      style={{ fontSize: `calc(${fontSize.base} * 0.8)` }}
                    >
                      ⚠️ 含有: {product.allergens.join('、')}
                    </p>
                  )}
                </div>

                {style.showPrice && (
                  <div className="text-right flex-shrink-0">
                    <div
                      className="px-3 py-1 rounded-full font-bold"
                      style={{
                        background: `linear-gradient(135deg, ${style.secondaryColor} 0%, ${style.primaryColor} 100%)`,
                        color: '#fff',
                        fontSize: fontSize.price,
                        boxShadow: `0 2px 8px ${style.secondaryColor}50`,
                      }}
                    >
                      ¥{product.price}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-end">
          {assets.qrCode && (
            <div className="text-center p-2 bg-white rounded-lg shadow">
              <img
                src={assets.qrCode}
                alt="QR Code"
                className={mode === 'phone' ? 'w-12 h-12' : 'w-14 h-14'}
              />
              <p
                style={{ color: style.primaryColor, fontSize: '10px' }}
                className="mt-1 font-medium"
              >
                📱 扫码点单
              </p>
            </div>
          )}
          <div
            className="text-center flex-1"
            style={{ color: style.primaryColor, fontSize: '10px', opacity: 0.7 }}
          >
            <p className="font-medium">🎁 今日特惠 · 限时活动</p>
            <p className="mt-1">{new Date().toLocaleDateString('zh-CN')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

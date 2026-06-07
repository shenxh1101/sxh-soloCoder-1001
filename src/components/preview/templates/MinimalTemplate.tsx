import type { Product, StyleSettings, Assets, FontSize } from '@/types';
import { getSizeLabel, getTemperatureIcon, getCategoryIcon, getFontSizeValue } from '@/utils/template';

interface MinimalTemplateProps {
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  mode: 'phone' | 'print';
}

export function MinimalTemplate({ products, style, assets, mode }: MinimalTemplateProps) {
  const fontSize = getFontSizeValue(style.fontSize);
  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder);

  const containerClass = mode === 'phone'
    ? 'w-full h-full p-5'
    : 'w-full h-full p-10';

  return (
    <div
      className={`${containerClass} overflow-hidden`}
      style={{
        background: '#ffffff',
        fontFamily: "'Noto Sans SC', sans-serif",
        position: 'relative',
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: style.primaryColor }}
      />

      <div className="relative z-10">
        <div className="text-center mb-8">
          {assets.logo && (
            <img
              src={assets.logo}
              alt="Logo"
              className={mode === 'phone' ? 'w-14 h-14 mx-auto mb-3 object-contain' : 'w-16 h-16 mx-auto mb-4 object-contain'}
            />
          )}
          <h1
            className="font-bold tracking-tight"
            style={{
              color: style.primaryColor,
              fontSize: mode === 'phone' ? fontSize.title : `calc(${fontSize.title} * 1.4)`,
            }}
          >
            {assets.shopName}
          </h1>
          <p
            className="mt-2 font-light"
            style={{
              color: style.primaryColor,
              opacity: 0.6,
              fontSize: fontSize.base,
            }}
          >
            {assets.shopSlogan}
          </p>
          <div
            className="mx-auto mt-4 h-px"
            style={{
              width: mode === 'phone' ? '40%' : '25%',
              backgroundColor: style.secondaryColor,
            }}
          />
        </div>

        <div className="space-y-1">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className={`py-3 ${product.isSoldOut ? 'opacity-40' : ''}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {style.showIcons && (
                      <span style={{ fontSize: fontSize.base }}>
                        {getCategoryIcon(product.category)}
                      </span>
                    )}
                    <h3
                      className="font-medium"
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
                        className="px-2 py-0.5 rounded text-xs font-medium"
                        style={{
                          backgroundColor: '#fee2e2',
                          color: '#dc2626',
                        }}
                      >
                        售罄
                      </span>
                    )}
                    {product.tags.length > 0 && (
                      <div className="flex gap-1">
                        {product.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full font-medium"
                            style={{
                              backgroundColor: style.secondaryColor,
                              color: '#fff',
                              fontSize: '10px',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mt-1">
                    <span
                      style={{
                        color: style.primaryColor,
                        opacity: 0.5,
                        fontSize: fontSize.base,
                      }}
                    >
                      {getSizeLabel(product.size, product.customSize)}
                    </span>

                    {product.description && (
                      <span
                        style={{
                          color: style.primaryColor,
                          opacity: 0.5,
                          fontSize: fontSize.base,
                        }}
                      >
                        · {product.description}
                      </span>
                    )}
                  </div>

                  {product.allergens.length > 0 && (
                    <p
                      className="mt-1"
                      style={{
                        color: '#dc2626',
                        fontSize: `calc(${fontSize.base} * 0.8)`,
                        opacity: 0.8,
                      }}
                    >
                      过敏提示: {product.allergens.join('、')}
                    </p>
                  )}
                </div>

                {style.showPrice && (
                  <div className="text-right flex-shrink-0">
                    <span
                      className="font-bold"
                      style={{
                        color: style.secondaryColor,
                        fontSize: fontSize.price,
                      }}
                    >
                      ¥{product.price}
                    </span>
                  </div>
                )}
              </div>

              <div
                className="mt-3 h-px"
                style={{ backgroundColor: `${style.primaryColor}10` }}
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-between items-end">
          {assets.qrCode && (
            <div className="text-center">
              <img
                src={assets.qrCode}
                alt="QR Code"
                className={mode === 'phone' ? 'w-14 h-14 p-1 border border-stone-200 rounded' : 'w-16 h-16 p-1 border border-stone-200 rounded'}
              />
              <p
                style={{
                  color: style.primaryColor,
                  opacity: 0.5,
                  fontSize: '10px',
                }}
                className="mt-1"
              >
                扫码点单
              </p>
            </div>
          )}
          <div
            className="text-center flex-1"
            style={{
              color: style.primaryColor,
              opacity: 0.4,
              fontSize: '10px',
            }}
          >
            <p>{new Date().toLocaleDateString('zh-CN')}</p>
            <p className="mt-1">品质生活，从一杯好咖啡开始</p>
          </div>
        </div>
      </div>
    </div>
  );
}

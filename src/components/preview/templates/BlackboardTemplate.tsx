import type { Product, StyleSettings, Assets, FontSize } from '@/types';
import { getSizeLabel, getTemperatureIcon, getCategoryIcon, getFontSizeValue } from '@/utils/template';

interface BlackboardTemplateProps {
  products: Product[];
  style: StyleSettings;
  assets: Assets;
  mode: 'phone' | 'print';
}

export function BlackboardTemplate({ products, style, assets, mode }: BlackboardTemplateProps) {
  const fontSize = getFontSizeValue(style.fontSize);
  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder);

  const containerClass = mode === 'phone'
    ? 'w-full h-full p-4'
    : 'w-full h-full p-8';

  return (
    <div
      className={`${containerClass} overflow-hidden`}
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        fontFamily: "'Caveat', cursive",
        position: 'relative',
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f5f5dc' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div
        className="absolute inset-x-0 top-0 h-4"
        style={{
          background: 'linear-gradient(180deg, #8B4513 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-4"
        style={{
          background: 'linear-gradient(0deg, #8B4513 0%, transparent 100%)',
        }}
      />

      <div className="relative z-10">
        <div className="text-center mb-6">
          {assets.logo && (
            <img
              src={assets.logo}
              alt="Logo"
              className={mode === 'phone' ? 'w-16 h-16 mx-auto mb-2 rounded-full object-contain' : 'w-20 h-20 mx-auto mb-3 rounded-full object-contain'}
            />
          )}
          <h1
            className="font-bold tracking-wide"
            style={{
              color: '#FFD700',
              fontSize: mode === 'phone' ? fontSize.title : `calc(${fontSize.title} * 1.3)`,
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            }}
          >
            {assets.shopName}
          </h1>
          <p
            className="italic mt-1"
            style={{
              color: '#f5f5dc',
              fontSize: fontSize.base,
              opacity: 0.9,
            }}
          >
            {assets.shopSlogan}
          </p>
          <div
            className="mx-auto mt-3 h-0.5"
            style={{
              width: mode === 'phone' ? '60%' : '40%',
              background: 'linear-gradient(90deg, transparent, #FFD700, transparent)',
            }}
          />
        </div>

        <div className="space-y-3">
          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className={`relative ${product.isSoldOut ? 'opacity-50' : ''}`}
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
                      className="font-semibold"
                      style={{
                        color: product.isSoldOut ? '#888' : '#f5f5dc',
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
                        style={{ backgroundColor: '#e74c3c', color: '#fff' }}
                      >
                        售罄
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span style={{ color: '#bbb', fontSize: fontSize.base }}>
                      {getSizeLabel(product.size, product.customSize)}
                    </span>
                    {product.tags.length > 0 && (
                      <div className="flex gap-1">
                        {product.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${style.secondaryColor}30`,
                              color: style.secondaryColor,
                              fontSize: '10px',
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {product.description && mode === 'print' && (
                    <p
                      className="mt-1 italic"
                      style={{ color: '#999', fontSize: `calc(${fontSize.base} * 0.85)` }}
                    >
                      {product.description}
                    </p>
                  )}

                  {product.allergens.length > 0 && mode === 'print' && (
                    <p
                      className="mt-1"
                      style={{ color: '#e74c3c', fontSize: `calc(${fontSize.base} * 0.8)` }}
                    >
                      ⚠️ 含: {product.allergens.join('、')}
                    </p>
                  )}
                </div>

                {style.showPrice && (
                  <div className="text-right flex-shrink-0">
                    <span
                      className="font-bold"
                      style={{
                        color: '#FFD700',
                        fontSize: fontSize.price,
                      }}
                    >
                      ¥{product.price}
                    </span>
                  </div>
                )}
              </div>

              <div
                className="mt-2 border-b border-dashed"
                style={{ borderColor: 'rgba(245, 245, 220, 0.2)' }}
              />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-end">
          {assets.qrCode && (
            <div className="text-center">
              <img
                src={assets.qrCode}
                alt="QR Code"
                className={mode === 'phone' ? 'w-12 h-12 bg-white p-1 rounded' : 'w-16 h-16 bg-white p-1 rounded'}
              />
              <p style={{ color: '#888', fontSize: '10px' }} className="mt-1">扫码点单</p>
            </div>
          )}
          <div
            className="text-center flex-1"
            style={{ color: '#888', fontSize: '10px' }}
          >
            <p>{new Date().toLocaleDateString('zh-CN')}</p>
            <p className="mt-1">欢迎再次光临 ☕</p>
          </div>
        </div>
      </div>
    </div>
  );
}

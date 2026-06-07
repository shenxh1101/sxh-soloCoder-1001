import { useRef } from 'react';
import { Upload, X, Image, QrCode } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useMenuStore } from '@/store/useMenuStore';

export function AssetUploader() {
  const { assets, updateAssets } = useMenuStore();
  const logoInputRef = useRef<HTMLInputElement>(null);
  const qrInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: 'logo' | 'qrCode'
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateAssets({ [type]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAsset = (type: 'logo' | 'qrCode') => {
    updateAssets({ [type]: undefined });
  };

  const renderUploadArea = (
    type: 'logo' | 'qrCode',
    label: string,
    icon: React.ReactNode,
    inputRef: React.RefObject<HTMLInputElement>
  ) => {
    const asset = assets[type];

    return (
      <div>
        <label className="block text-sm font-medium text-stone-700 mb-2">
          {label}
        </label>
        {asset ? (
          <div className="relative w-full h-28 bg-stone-50 rounded-lg border-2 border-dashed border-stone-300 flex items-center justify-center overflow-hidden">
            <img src={asset} alt={label} className="max-w-full max-h-full object-contain" />
            <button
              onClick={() => handleRemoveAsset(type)}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => inputRef.current?.click()}
            className="w-full h-28 bg-stone-50 rounded-lg border-2 border-dashed border-stone-300 flex flex-col items-center justify-center gap-2 hover:border-[#FF8A65] hover:bg-orange-50 transition-all group"
          >
            {icon}
            <span className="text-sm text-stone-500 group-hover:text-[#FF8A65]">
              点击上传
            </span>
          </button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileUpload(e, type)}
          className="hidden"
        />
      </div>
    );
  };

  return (
    <Card title="素材管理" description="上传店铺logo和二维码">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {renderUploadArea('logo', '店铺 Logo', <Image className="w-8 h-8 text-stone-400" />, logoInputRef)}
          {renderUploadArea('qrCode', '二维码', <QrCode className="w-8 h-8 text-stone-400" />, qrInputRef)}
        </div>

        <Input
          label="店铺名称"
          value={assets.shopName}
          onChange={(e) => updateAssets({ shopName: e.target.value })}
          placeholder="例如：醇香咖啡"
        />

        <Input
          label="店铺标语"
          value={assets.shopSlogan}
          onChange={(e) => updateAssets({ shopSlogan: e.target.value })}
          placeholder="例如：每一杯，都是用心之作"
        />
      </div>
    </Card>
  );
}

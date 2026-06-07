import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Card } from '@/components/ui/Card';
import { useMenuStore } from '@/store/useMenuStore';
import type { Product } from '@/types';
import {
  CATEGORY_OPTIONS,
  SIZE_OPTIONS,
  TEMPERATURE_OPTIONS,
  DEFAULT_TAGS,
  DEFAULT_ALLERGENS,
} from '@/types';

interface ProductFormProps {
  editProduct?: Product | null;
  onClose?: () => void;
}

export function ProductForm({ editProduct, onClose }: ProductFormProps) {
  const { addProduct, updateProduct } = useMenuStore();
  const isEditing = !!editProduct;

  const [formData, setFormData] = useState({
    name: editProduct?.name || '',
    category: editProduct?.category || 'coffee',
    size: editProduct?.size || 'medium',
    customSize: editProduct?.customSize || '',
    temperature: editProduct?.temperature || 'both',
    price: editProduct?.price || 0,
    tags: editProduct?.tags || [],
    allergens: editProduct?.allergens || [],
    isSoldOut: editProduct?.isSoldOut || false,
    description: editProduct?.description || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) {
      newErrors.name = '请输入饮品名称';
    }
    if (formData.price <= 0) {
      newErrors.price = '请输入有效的价格';
    }
    if (formData.size === 'custom' && !formData.customSize.trim()) {
      newErrors.customSize = '请输入自定义规格';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const productData = {
      ...formData,
      price: Number(formData.price),
      tags: formData.tags,
      allergens: formData.allergens,
    };

    if (isEditing && editProduct) {
      updateProduct(editProduct.id, productData);
    } else {
      addProduct(productData);
    }

    onClose?.();
  };

  const toggleTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const toggleAllergen = (allergen: string) => {
    setFormData((prev) => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter((a) => a !== allergen)
        : [...prev.allergens, allergen],
    }));
  };

  return (
    <Card className="mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-stone-800">
          {isEditing ? '编辑饮品' : '添加饮品'}
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="饮品名称"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={errors.name}
            placeholder="例如：拿铁咖啡"
          />
          <Input
            label="价格 (元)"
            type="number"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
            error={errors.price}
            placeholder="0.00"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="分类"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
            options={CATEGORY_OPTIONS}
          />
          <Select
            label="规格"
            value={formData.size}
            onChange={(e) => setFormData({ ...formData, size: e.target.value as any })}
            options={SIZE_OPTIONS}
          />
          <Select
            label="温度"
            value={formData.temperature}
            onChange={(e) => setFormData({ ...formData, temperature: e.target.value as any })}
            options={TEMPERATURE_OPTIONS}
          />
        </div>

        {formData.size === 'custom' && (
          <Input
            label="自定义规格"
            value={formData.customSize}
            onChange={(e) => setFormData({ ...formData, customSize: e.target.value })}
            error={errors.customSize}
            placeholder="例如：特大杯 / 1份"
          />
        )}

        <Input
          label="描述（可选）"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="简短描述这款饮品..."
        />

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            推荐标签
          </label>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  formData.tags.includes(tag)
                    ? 'bg-[#FF8A65] text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">
            过敏提示
          </label>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_ALLERGENS.map((allergen) => (
              <button
                key={allergen}
                type="button"
                onClick={() => toggleAllergen(allergen)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                  formData.allergens.includes(allergen)
                    ? 'bg-red-100 text-red-700 border border-red-300'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {allergen}
              </button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.isSoldOut}
            onChange={(e) => setFormData({ ...formData, isSoldOut: e.target.checked })}
            className="w-5 h-5 rounded border-stone-300 text-[#FF8A65] focus:ring-[#FF8A65]"
          />
          <span className="text-sm text-stone-700">标记为售罄</span>
        </label>

        <div className="flex gap-3 pt-2">
          <Button type="submit" className="flex-1">
            <Plus className="w-4 h-4" />
            {isEditing ? '保存修改' : '添加饮品'}
          </Button>
          {onClose && (
            <Button type="button" variant="outline" onClick={onClose}>
              取消
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}

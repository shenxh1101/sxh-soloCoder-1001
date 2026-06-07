import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Pencil, Trash2, Flame, Snowflake } from 'lucide-react';
import { useMenuStore } from '@/store/useMenuStore';
import type { Product } from '@/types';
import { getSizeLabel, getCategoryIcon } from '@/utils/template';

interface ProductItemProps {
  product: Product;
  onEdit: (product: Product) => void;
}

export function ProductItem({ product, onEdit }: ProductItemProps) {
  const { deleteProduct } = useMenuStore();

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: product.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-stone-200 rounded-lg p-3 mb-2 transition-all ${
        isDragging ? 'opacity-50 shadow-lg' : ''
      } ${product.isSoldOut ? 'bg-stone-50' : ''}`}
    >
      <div className="flex items-start gap-3">
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-1 text-stone-400 hover:text-stone-600"
        >
          <GripVertical className="w-5 h-5" />
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-lg">{getCategoryIcon(product.category)}</span>
            <h4 className={`font-semibold text-stone-800 ${product.isSoldOut ? 'line-through text-stone-400' : ''}`}
            >
              {product.name}
            </h4>
            {product.temperature === 'hot' && <Flame className="w-4 h-4 text-orange-500" />}
            {product.temperature === 'iced' && <Snowflake className="w-4 h-4 text-blue-400" />}
            {product.temperature === 'both' && (
              <>
                <Flame className="w-4 h-4 text-orange-500" />
                <Snowflake className="w-4 h-4 text-blue-400" />
              </>
            )}
            {product.isSoldOut && (
              <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-medium rounded">
              售罄
            </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1 text-sm text-stone-500 flex-wrap">
            <span>{getSizeLabel(product.size, product.customSize)}</span>
            <span>·</span>
            <span className="font-semibold text-[#3E2723]">¥{product.price}</span>
          </div>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 bg-[#FF8A65]/10 text-[#FF8A65] text-xs font-medium rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {product.allergens.length > 0 && (
            <div className="text-xs text-stone-400 mt-1">
              过敏提示: {product.allergens.join('、')}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(product)}
            className="p-2 text-stone-400 hover:text-[#3E2723] hover:bg-stone-100 rounded-lg transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => deleteProduct(product.id)}
            className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

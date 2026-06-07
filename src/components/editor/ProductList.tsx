import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ProductItem } from './ProductItem';
import { ProductForm } from './ProductForm';
import { useMenuStore } from '@/store/useMenuStore';
import type { Product } from '@/types';

export function ProductList() {
  const { products, reorderProducts } = useMenuStore();
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = products.findIndex((p) => p.id === active.id);
      const newIndex = products.findIndex((p) => p.id === over.id);
      reorderProducts(oldIndex, newIndex);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const sortedProducts = [...products].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <Card title="商品编辑" description="管理您的饮品菜单，支持拖拽排序">
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full mb-4">
          <Plus className="w-4 h-4" />
          添加饮品
        </Button>
      )}

      {showForm && (
        <ProductForm
          editProduct={editingProduct}
          onClose={handleCloseForm}
        />
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={sortedProducts.map((p) => p.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
            {sortedProducts.length === 0 ? (
              <div className="text-center py-8 text-stone-500">
                暂无饮品，点击上方按钮添加
              </div>
            ) : (
              sortedProducts.map((product) => (
                <ProductItem
                  key={product.id}
                  product={product}
                  onEdit={handleEdit}
                />
              ))
            )}
          </div>
        </SortableContext>
      </DndContext>
    </Card>
  );
}

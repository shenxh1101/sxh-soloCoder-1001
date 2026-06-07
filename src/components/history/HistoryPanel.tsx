import { Trash2, RotateCcw, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useMenuStore } from '@/store/useMenuStore';
import { formatDate } from '@/utils/storage';

export function HistoryPanel() {
  const { history, loadFromHistory, deleteHistory } = useMenuStore();

  return (
    <Card title="历史记录" description="最近5次编辑内容">
      {history.length === 0 ? (
        <div className="text-center py-8 text-stone-500">
          <Clock className="w-12 h-12 mx-auto mb-2 opacity-30" />
          <p>暂无历史记录</p>
          <p className="text-sm mt-1">编辑并保存后将显示在这里</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[400px] overflow-y-auto">
          {history.map((record) => (
            <div
              key={record.id}
              className="flex gap-3 p-3 bg-stone-50 rounded-lg border border-stone-200 hover:border-stone-300 transition-all"
            >
              {record.thumbnail ? (
                <div className="w-16 h-20 flex-shrink-0 rounded overflow-hidden border border-stone-200 bg-white">
                  <img
                    src={record.thumbnail}
                    alt={record.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-16 h-20 flex-shrink-0 rounded bg-stone-200 flex items-center justify-center">
                  <span className="text-2xl">☕</span>
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-stone-800 truncate">
                  {record.name}
                </h4>
                <p className="text-xs text-stone-500 mt-1">
                  {formatDate(record.createdAt)}
                </p>
                <p className="text-xs text-stone-400 mt-1">
                  {record.products.length} 款饮品
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => loadFromHistory(record.id)}
                  className="px-2"
                >
                  <RotateCcw className="w-3 h-3" />
                  恢复
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => deleteHistory(record.id)}
                  className="px-2 text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3 h-3" />
                  删除
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

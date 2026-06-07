import { useState } from 'react';
import { Download, FileImage, FileText, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useMenuStore } from '@/store/useMenuStore';
import { exportAsPNG, exportAsPDF, generateFilename, captureElement } from '@/utils/export';

interface ExportButtonsProps {
  previewRef: React.RefObject<HTMLDivElement | null>;
}

export function ExportButtons({ previewRef }: ExportButtonsProps) {
  const { assets, previewMode, saveToHistory } = useMenuStore();
  const [exporting, setExporting] = useState(false);

  const handleExportPNG = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const filename = generateFilename(assets.shopName);
      const dataUrl = await exportAsPNG(previewRef.current, `${filename}_${previewMode === 'phone' ? '手机版' : '打印版'}`);
      saveToHistory(dataUrl);
    } catch (error) {
      console.error('导出PNG失败:', error);
      alert('导出失败，请重试');
    } finally {
      setExporting(false);
    }
  };

  const handleExportPDF = async () => {
    if (!previewRef.current) return;
    setExporting(true);
    try {
      const filename = generateFilename(assets.shopName);
      await exportAsPDF(
        previewRef.current,
        previewMode === 'print' ? 'landscape' : 'portrait',
        `${filename}_${previewMode === 'phone' ? '手机版' : '打印版'}`
      );
      const thumbnail = await captureElement(previewRef.current, 1);
      saveToHistory(thumbnail);
    } catch (error) {
      console.error('导出PDF失败:', error);
      alert('导出失败，请重试');
    } finally {
      setExporting(false);
    }
  };

  const handleSave = async () => {
    if (!previewRef.current) return;
    try {
      const thumbnail = await captureElement(previewRef.current, 1);
      saveToHistory(thumbnail);
      alert('已保存到历史记录');
    } catch (error) {
      console.error('保存失败:', error);
      alert('保存失败，请重试');
    }
  };

  return (
    <Card title="导出操作" description="导出图片或PDF，或保存当前编辑">
      <div className="space-y-3">
        <Button
          onClick={handleExportPNG}
          className="w-full"
          disabled={exporting}
          variant="secondary"
        >
          <FileImage className="w-4 h-4" />
          {exporting ? '导出中...' : '导出 PNG 图片'}
        </Button>

        <Button
          onClick={handleExportPDF}
          className="w-full"
          disabled={exporting}
        >
          <FileText className="w-4 h-4" />
          {exporting ? '导出中...' : '导出 PDF 文件'}
        </Button>

        <Button
          onClick={handleSave}
          className="w-full"
          variant="outline"
          disabled={exporting}
        >
          <Save className="w-4 h-4" />
          保存到历史记录
        </Button>

        <p className="text-xs text-stone-500 text-center pt-2">
          导出时会自动保存到历史记录，方便下次修改
        </p>
      </div>
    </Card>
  );
}

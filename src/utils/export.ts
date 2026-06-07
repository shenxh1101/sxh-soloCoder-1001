import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const captureElement = async (element: HTMLElement, scale: number = 2): Promise<string> => {
  const canvas = await html2canvas(element, {
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: false,
  });
  return canvas.toDataURL('image/png');
};

export const downloadImage = (dataUrl: string, filename: string): void => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportAsPNG = async (element: HTMLElement, filename: string = 'menu'): Promise<string> => {
  const dataUrl = await captureElement(element);
  downloadImage(dataUrl, `${filename}.png`);
  return dataUrl;
};

export const exportAsPDF = async (
  element: HTMLElement,
  orientation: 'portrait' | 'landscape' = 'portrait',
  filename: string = 'menu'
): Promise<void> => {
  const dataUrl = await captureElement(element);

  const { width, height } = element.getBoundingClientRect();

  const pdfWidth = orientation === 'landscape' ? 297 : 210;
  const pdfHeight = orientation === 'landscape' ? 210 : 297;

  const imgRatio = width / height;
  const pageRatio = pdfWidth / pdfHeight;

  let finalWidth: number;
  let finalHeight: number;

  if (imgRatio > pageRatio) {
    finalWidth = pdfWidth;
    finalHeight = pdfWidth / imgRatio;
  } else {
    finalHeight = pdfHeight;
    finalWidth = pdfHeight * imgRatio;
  }

  const x = (pdfWidth - finalWidth) / 2;
  const y = (pdfHeight - finalHeight) / 2;

  const pdf = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4',
  });

  pdf.addImage(dataUrl, 'PNG', x, y, finalWidth, finalHeight);
  pdf.save(`${filename}.pdf`);
};

export const generateFilename = (shopName: string): string => {
  const date = new Date();
  const dateStr = `${date.getFullYear()}${(date.getMonth() + 1)}${date.getDate()}`;
  const safeName = shopName.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '');
  return `${safeName}_${dateStr}`;
};

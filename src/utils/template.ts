import type { TemplateType, FontSize } from '@/types';

export const getFontSizeValue = (size: FontSize): { base: string; title: string; price: string } => {
  switch (size) {
    case 'small':
      return { base: '12px', title: '16px', price: '18px' };
    case 'medium':
      return { base: '14px', title: '20px', price: '24px' };
    case 'large':
      return { base: '16px', title: '24px', price: '32px' };
  }
};

export const getTemplateStyles = (template: TemplateType, primaryColor: string, secondaryColor: string) => {
  switch (template) {
    case 'blackboard':
      return {
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        textColor: '#f5f5dc',
        accentColor: secondaryColor || '#FFD700',
        borderColor: '#8B4513',
        fontFamily: "'Caveat', cursive",
      };
    case 'minimal':
      return {
        background: '#ffffff',
        textColor: primaryColor || '#3E2723',
        accentColor: secondaryColor || '#FF8A65',
        borderColor: '#e5e5e5',
        fontFamily: "'Noto Sans SC', sans-serif",
      };
    case 'festival':
      return {
        background: 'linear-gradient(135deg, #fff5e6 0%, #ffe4cc 100%)',
        textColor: primaryColor || '#8B0000',
        accentColor: secondaryColor || '#FF6B35',
        borderColor: '#FFD700',
        fontFamily: "'Noto Serif SC', serif",
      };
  }
};

export const getTemperatureIcon = (temperature: 'hot' | 'iced' | 'both'): string => {
  switch (temperature) {
    case 'hot':
      return '🔥';
    case 'iced':
      return '🧊';
    case 'both':
      return '🔥🧊';
  }
};

export const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'coffee':
      return '☕';
    case 'tea':
      return '🍵';
    case 'juice':
      return '🧃';
    case 'dessert':
      return '🍰';
    default:
      return '🍴';
  }
};

export const getSizeLabel = (size: string, customSize?: string): string => {
  if (size === 'custom' && customSize) {
    return customSize;
  }
  switch (size) {
    case 'small':
      return '小杯';
    case 'medium':
      return '中杯';
    case 'large':
      return '大杯';
    default:
      return '';
  }
};

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, title, description, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden',
          className
        )}
        {...props}
      >
        {(title || description) && (
          <div className="px-4 py-3 border-b border-stone-100">
            {title && <h3 className="text-lg font-semibold text-stone-800">{title}</h3>}
            {description && <p className="text-sm text-stone-500 mt-1">{description}</p>}
          </div>
        )}
        <div className="p-4">{children}</div>
      </div>
    );
  }
);

Card.displayName = 'Card';

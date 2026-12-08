/* eslint-disable react-refresh/only-export-components */
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const cardVariants = cva(
  'relative overflow-hidden rounded-[8px] bg-surface border border-line text-ink shadow-card z-[1] transition-colors',
  {
    variants: {
      variant: {
        default: '',
        stat: 'border-brand/40',
        outline: 'border-brand/45',
        accent: 'border-brand/60 shadow-[0_0_24px_-8px_rgba(42,157,143,0.35)]',
        elevated: 'shadow-lg',
        glass: '',
        interactive: 'cursor-pointer hover:border-brand transition-colors',
      },
      padding: {
        default: 'px-6 pb-6 pt-9',
        sm: 'px-4 pb-4 pt-8',
        lg: 'px-8 pb-8 pt-10',
        none: 'pt-7',
      },
    },
    defaultVariants: {
      variant: 'default',
      padding: 'default',
    },
  },
);

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  accentBar?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, padding, accentBar: _accentBar, children, ...props }, ref) => (
    <div
      ref={ref}
      data-window-card="true"
      className={cn(cardVariants({ variant, padding }), className)}
      {...props}
    >
      <div className="absolute top-0 left-0 flex items-center p-[9px] pointer-events-none z-10" aria-hidden="true">
        <div className="px-[4px] py-0">
          <span className="inline-block items-center w-[10px] h-[10px] p-[1px] rounded-full bg-[#ff605c]" />
        </div>
        <div className="px-[4px] py-0">
          <span className="inline-block items-center w-[10px] h-[10px] p-[1px] rounded-full bg-[#ffbd44]" />
        </div>
        <div className="px-[4px] py-0">
          <span className="inline-block items-center w-[10px] h-[10px] p-[1px] rounded-full bg-[#00ca4e]" />
        </div>
      </div>
      {children}
    </div>
  ),
);
Card.displayName = 'Card';

const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col gap-1 mb-4', className)} {...props} />
  ),
);
CardHeader.displayName = 'CardHeader';

const CardTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    // eslint-disable-next-line jsx-a11y/heading-has-content
    <h3
      ref={ref}
      className={cn('font-display text-lg font-bold text-[var(--color-title)] tracking-tight', className)}
      {...props}
    />
  ),
);
CardTitle.displayName = 'CardTitle';

const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} data-subtitle="true" className={cn('text-sm text-[var(--color-subtitle)]', className)} {...props} />
  ),
);
CardDescription.displayName = 'CardDescription';

const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('text-sm text-ink', className)} {...props} />
  ),
);
CardContent.displayName = 'CardContent';

const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex items-center gap-3 mt-4 pt-4 border-t border-line', className)} {...props} />
  ),
);
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, cardVariants };

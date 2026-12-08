import * as React from 'react';
import { cn } from '../../lib/utils';

export interface WindowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  contentClassName?: string;
  fluid?: boolean;
}

const WindowCard = React.forwardRef<HTMLDivElement, WindowCardProps>(
  ({ className, contentClassName, fluid = false, children, ...props }, ref) => (
    <div
      ref={ref}
      data-window-card="true"
      className={cn(
        'relative overflow-hidden bg-surface border border-line rounded-[8px] shadow-card text-ink z-[1] transition-colors',
        fluid ? 'w-full' : 'w-[190px] h-[254px] mx-auto',
        className,
      )}
      {...props}
    >
      <div className="flex items-center p-[9px]" aria-hidden="true">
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
      <div className={cn(contentClassName)}>{children}</div>
    </div>
  ),
);
WindowCard.displayName = 'WindowCard';

export { WindowCard };

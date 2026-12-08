import * as React from 'react';
import { cn } from '../../lib/utils';

export const PLATFORM_PALETTE = [
  { hex: '264653', bgClass: 'bg-[#264653]', textClass: 'text-[#E9C46A]', name: 'Petrol Slate' },
  { hex: '2A9D8F', bgClass: 'bg-[#2A9D8F]', textClass: 'text-[#E9C46A]', name: 'Persian Teal' },
  { hex: 'E9C46A', bgClass: 'bg-[#E9C46A]', textClass: 'text-[#264653]', name: 'Saffron Gold' },
  { hex: 'F4A261', bgClass: 'bg-[#F4A261]', textClass: 'text-[#264653]', name: 'Sandy Amber' },
  { hex: 'E76F51', bgClass: 'bg-[#E76F51]', textClass: 'text-[#E9C46A]', name: 'Burnt Coral' },
] as const;

export interface ColorPaletteCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
}

const ColorPaletteCard = React.forwardRef<HTMLDivElement, ColorPaletteCardProps>(
  ({ className, label = 'Paleta Oficial', ...props }, ref) => {
    const [copiedHex, setCopiedHex] = React.useState<string | null>(null);

    const handleCopy = (hex: string) => {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        void navigator.clipboard.writeText(`#${hex}`);
      }
      setCopiedHex(hex);
      window.setTimeout(() => setCopiedHex(null), 1400);
    };

    return (
      <div
        ref={ref}
        className={cn(
          'h-[200px] w-full max-w-[350px] rounded-[1em] overflow-hidden shadow-card border border-line font-sans',
          className,
        )}
        {...props}
      >
        <div className="flex h-[86%] w-full">
          {PLATFORM_PALETTE.map((swatch) => (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => handleCopy(swatch.hex)}
              title={`Copiar #${swatch.hex} (${swatch.name})`}
              className={cn(
                'group/swatch h-full flex-1 flex items-center justify-center font-semibold tracking-[1px] transition-[flex,box-shadow] duration-100 ease-linear hover:flex-[2] hover:shadow-[rgba(100,100,111,0.2)_0px_7px_29px_0px] cursor-pointer focus-visible:outline-none focus-visible:flex-[2]',
                swatch.bgClass,
                swatch.textClass,
              )}
            >
              <span className="opacity-0 group-hover/swatch:opacity-100 group-focus-visible/swatch:opacity-100 transition-opacity duration-100 ease-linear font-mono text-xs">
                {copiedHex === swatch.hex ? 'COPIADO' : swatch.hex}
              </span>
            </button>
          ))}
        </div>
        <div className="h-[14%] w-full bg-surface-2 flex items-center justify-between px-[1.5em] box-border text-[var(--color-subtitle)] text-xs font-mono">
          <span>{copiedHex ? `#${copiedHex} copiado` : label}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 18 18"
            aria-hidden="true"
            className="fill-[var(--color-title)] scale-120 shrink-0"
          >
            <path d="M4 7.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5S5.5 9.83 5.5 9 4.83 7.5 4 7.5zm10 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm-5 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5S9.83 7.5 9 7.5z" />
          </svg>
        </div>
      </div>
    );
  },
);
ColorPaletteCard.displayName = 'ColorPaletteCard';

export { ColorPaletteCard };

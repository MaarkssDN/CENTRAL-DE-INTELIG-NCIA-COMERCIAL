import React, { useId } from 'react';
import { cn } from '../lib/utils';

export interface LogoProps {
  variant?: 'default' | 'white' | 'symbol';
  className?: string;
  size?: number;
  showText?: boolean;
  subtitle?: string;
}

export const Logo: React.FC<LogoProps> = ({
  variant = 'default',
  className = 'h-8',
  size,
  showText,
  subtitle = 'Revenue Intelligence OS',
}) => {
  const uid = useId().replace(/:/g, '');
  const isSymbolOnly = variant === 'symbol' || showText === false;

  const symbolSvg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Birth Hub 360°"
      className={cn(size ? 'shrink-0' : className, 'drop-shadow-[0_3px_10px_rgba(38,70,83,0.22)]')}
    >
      <title>Birth Hub 360°</title>
      <defs>
        <linearGradient id={`bh-tile-${uid}`} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2F5969" />
          <stop offset="55%" stopColor="#264653" />
          <stop offset="100%" stopColor="#1B343E" />
        </linearGradient>
        <linearGradient id={`bh-wing-teal-${uid}`} x1="14" y1="46" x2="36" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#218377" />
          <stop offset="100%" stopColor="#2A9D8F" />
        </linearGradient>
        <linearGradient id={`bh-wing-gold-${uid}`} x1="28" y1="12" x2="50" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5DA8B" />
          <stop offset="55%" stopColor="#E9C46A" />
          <stop offset="100%" stopColor="#F4A261" />
        </linearGradient>
        <linearGradient id={`bh-wing-coral-${uid}`} x1="20" y1="36" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F4A261" />
          <stop offset="100%" stopColor="#E76F51" />
        </linearGradient>
      </defs>

      {/* Sculpted architectural squircle container */}
      <rect x="3" y="3" width="58" height="58" rx="16" fill={`url(#bh-tile-${uid})`} />
      <rect x="3.75" y="3.75" width="56.5" height="56.5" rx="15.25" stroke="#E9C46A" strokeOpacity="0.38" strokeWidth="1.5" />

      {/* Three interlocking folded geometric ribbons forming an ascending horizon prism */}
      {/* Left ascending teal wing */}
      <path
        d="M15 41.5L29.5 16.5C30.4 15 32.6 15 33.5 16.5L36.5 21.8L24.5 42.5C23.6 44 21.4 44.5 19.8 43.8L15 41.5Z"
        fill={`url(#bh-wing-teal-${uid})`}
      />
      {/* Upper-right golden crest fold */}
      <path
        d="M32 14.5L49 41.5L43.2 44.2C41.7 44.9 39.9 44.3 39 42.8L29 25.8L32 14.5Z"
        fill={`url(#bh-wing-gold-${uid})`}
      />
      {/* Base coral bridge ribbon locking the 360° loop */}
      <path
        d="M16.5 42.2L29.8 34.8C31.2 34 32.8 34 34.2 34.8L47.5 42.2C45.8 45.4 42.5 47.5 38.8 47.5H25.2C21.5 47.5 18.2 45.4 16.5 42.2Z"
        fill={`url(#bh-wing-coral-${uid})`}
      />

      {/* Crisp geometric apex highlight diamond */}
      <path d="M32 25.5L36.2 32L32 35.6L27.8 32L32 25.5Z" fill="#FEF8E8" fillOpacity="0.92" />
    </svg>
  );

  if (isSymbolOnly) {
    return symbolSvg;
  }

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', size ? className : '')}>
      <div className={size ? '' : 'h-8 w-8 shrink-0'}>
        {React.cloneElement(symbolSvg, {
          width: size ?? 36,
          height: size ?? 36,
          className: 'shrink-0 drop-shadow-[0_3px_10px_rgba(38,70,83,0.22)]',
        })}
      </div>
      <div className="flex flex-col leading-none">
        <div className="font-display font-bold tracking-tight text-base flex items-baseline gap-1">
          <span className="text-[var(--color-title)]">BIRTH</span>
          <span className="text-[#2A9D8F]">HUB</span>
          <span className="text-[#E76F51] font-mono text-xs font-bold">360°</span>
        </div>
        {subtitle && (
          <span data-subtitle="true" className="text-[9px] font-mono uppercase tracking-[0.14em] text-[var(--color-subtitle)] mt-0.5">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

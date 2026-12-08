import React, { useId } from 'react';
import { cn } from '../lib/utils';

export interface LogoProps {
  variant?: 'default' | 'white' | 'symbol';
  className?: string;
  size?: number;
  showText?: boolean;
  subtitle?: string;
}

/**
 * Logotipo Institucional Oficial Birth Hub 360°
 * Suporta variant='symbol' (emblema orbital) e variant='default'|'white' (horizontal com wordmark).
 */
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
      viewBox="0 0 256 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Birth Hub 360°"
      className={cn(size ? 'shrink-0' : className, 'drop-shadow-[0_0_14px_rgba(0,212,255,0.28)]')}
    >
      <title>Birth Hub 360° — Símbolo Oficial</title>
      <defs>
        <linearGradient id={`bh-o0-${uid}`} gradientUnits="userSpaceOnUse" x1="127.14" y1="46.00" x2="199.44" y2="87.75">
          <stop offset="0" stopColor="#00D4FF" />
          <stop offset="1" stopColor="#FF2D9B" />
        </linearGradient>
        <linearGradient id={`bh-o1-${uid}`} gradientUnits="userSpaceOnUse" x1="198.58" y1="86.26" x2="198.58" y2="169.74">
          <stop offset="0" stopColor="#FF2D9B" />
          <stop offset="1" stopColor="#FFC107" />
        </linearGradient>
        <linearGradient id={`bh-o2-${uid}`} gradientUnits="userSpaceOnUse" x1="199.44" y1="168.25" x2="127.14" y2="210.00">
          <stop offset="0" stopColor="#FFC107" />
          <stop offset="1" stopColor="#00D4FF" />
        </linearGradient>
        <linearGradient id={`bh-o3-${uid}`} gradientUnits="userSpaceOnUse" x1="128.86" y1="210.00" x2="56.56" y2="168.25">
          <stop offset="0" stopColor="#00D4FF" />
          <stop offset="1" stopColor="#3B82F6" />
        </linearGradient>
        <linearGradient id={`bh-o4-${uid}`} gradientUnits="userSpaceOnUse" x1="57.42" y1="169.74" x2="57.42" y2="86.26">
          <stop offset="0" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#8B7DFF" />
        </linearGradient>
        <linearGradient id={`bh-o5-${uid}`} gradientUnits="userSpaceOnUse" x1="56.56" y1="87.75" x2="128.86" y2="46.00">
          <stop offset="0" stopColor="#8B7DFF" />
          <stop offset="1" stopColor="#00D4FF" />
        </linearGradient>
        <linearGradient id={`bh-bar-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#00D4FF" />
          <stop offset="0.45" stopColor="#FF2D9B" stopOpacity="0.25" />
          <stop offset="0.55" stopColor="#FFC107" stopOpacity="0.25" />
          <stop offset="1" stopColor="#FFC107" />
        </linearGradient>
        <radialGradient id={`bh-sheen-${uid}`} cx="0.3" cy="0.25" r="0.55">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`bh-core-shade-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="0.42" stopColor="#000000" stopOpacity="0" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <g>
        <circle
          cx="128.0"
          cy="128.0"
          r="118.12"
          fill="none"
          stroke="#FFC107"
          strokeWidth="11.77"
          opacity="0.6"
          strokeDasharray="1.44 10.93"
        />
        <g fill="none" strokeWidth="16.0">
          <path stroke={`url(#bh-o0-${uid})`} d="M127.14 46.00 A82.0 82.0 0 0 1 199.44 87.75" />
          <path stroke={`url(#bh-o1-${uid})`} d="M198.58 86.26 A82.0 82.0 0 0 1 198.58 169.74" />
          <path stroke={`url(#bh-o2-${uid})`} d="M199.44 168.25 A82.0 82.0 0 0 1 127.14 210.00" />
          <path stroke={`url(#bh-o3-${uid})`} d="M128.86 210.00 A82.0 82.0 0 0 1 56.56 168.25" />
          <path stroke={`url(#bh-o4-${uid})`} d="M57.42 169.74 A82.0 82.0 0 0 1 57.42 86.26" />
          <path stroke={`url(#bh-o5-${uid})`} d="M56.56 87.75 A82.0 82.0 0 0 1 128.86 46.00" />
        </g>
        <circle cx="128.0" cy="128.0" r="90" fill={`url(#bh-sheen-${uid})`} />
        <circle cx="128.0" cy="128.0" r="74.0" fill="#0D0D0D" />
        <circle cx="128.0" cy="128.0" r="74.0" fill={`url(#bh-core-shade-${uid})`} />
        <circle cx="128.0" cy="128.0" r="61.5" fill="none" stroke="#FFC107" strokeWidth="5.0" />
        <rect x="64.0" y="126.5" width="128.0" height="3.0" fill={`url(#bh-bar-${uid})`} />
        <path
          fill="#F8F9FF"
          transform="matrix(0.0740 0 0 -0.0740 104.45 154.20)"
          d="M450.4 707Q574.2 707 627.9 670.8Q681.6 634.6 681.6 573.4Q681.6 520.8 646.8 476.7Q612 432.6 547 404.5Q482 376.4 391 370.8Q511 369.4 573.8 326.1Q636.6 282.8 636.6 218.2Q636.6 165.8 612.2 125.1Q587.8 84.4 543.2 56.4Q498.6 28.4 436 14.2Q373.4 0 297 0Q267.8 0 227.6 1.5Q187.4 3 121 3Q94.8 3 63.8 2.5Q32.8 2 3.7 1.5Q-25.4 1 -45 0L-41 20Q-7 22 12 28Q31 34 42 52Q53 70 62 106L194 602Q201.8 632.8 202.4 651.3Q203 669.8 188.5 678.5Q174 687.2 135 688L140 708Q159.6 707 188.2 706.5Q216.8 706 247.7 705.5Q278.6 705 303 705Q353.2 705 385.7 706Q418.2 707 450.4 707ZM266 359 270 376H339.2Q393.8 376 430.6 407.9Q467.4 439.8 486.2 490.8Q505 541.8 505 596.8Q505 636.6 491.5 662.3Q478 688 438.6 688Q413 688 401 674.1Q389 660.2 378 617L243 106Q238.2 86.4 235.7 67.1Q233.2 47.8 242.2 35.4Q251.2 23 278.8 23Q331.6 23 368.9 53.4Q406.2 83.8 426.6 132.9Q447 182 447 237.2Q447 270.4 437.2 297.9Q427.4 325.4 404.3 342.2Q381.2 359 341.6 359Z"
        />
      </g>
    </svg>
  );

  if (isSymbolOnly) {
    return symbolSvg;
  }

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', size ? className : '')}>
      <div className={size ? '' : 'h-8 w-8 shrink-0'}>
        {React.cloneElement(symbolSvg, {
          width: size ?? 34,
          height: size ?? 34,
          className: 'shrink-0 drop-shadow-[0_0_12px_rgba(0,212,255,0.28)]',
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

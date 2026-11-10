import React, { useState } from 'react';
import {
  BIRTHHUB_CHARACTERS,
  type CharacterId,
  type CharacterState,
} from '../../lib/characters';
import { cn } from '../../lib/utils';

export interface CharacterAvatarProps {
  character: CharacterId;
  state?: CharacterState;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showHalo?: boolean;
  showStatusDot?: boolean;
  showBadge?: boolean;
  className?: string;
  title?: string;
}

const SIZE_MAP: Record<NonNullable<CharacterAvatarProps['size']>, { box: string; px: number; dot: string }> = {
  xs: { box: 'w-6 h-6', px: 24, dot: 'w-1.5 h-1.5' },
  sm: { box: 'w-8 h-8', px: 32, dot: 'w-2 h-2' },
  md: { box: 'w-10 h-10', px: 40, dot: 'w-2.5 h-2.5' },
  lg: { box: 'w-14 h-14', px: 56, dot: 'w-3 h-3' },
  xl: { box: 'w-20 h-20', px: 80, dot: 'w-3.5 h-3.5' },
};

/**
 * Componente oficial dos 9 personagens sintéticos do Birth Hub 360°.
 * Renderiza o SVG vetorial original com estados semânticos (idle, listening,
 * processing, speaking, success, error) e fallback vetorial local.
 */
export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({
  character,
  state = 'idle',
  size = 'md',
  showHalo = true,
  showStatusDot = false,
  showBadge = false,
  className,
  title,
}) => {
  const [imgError, setImgError] = useState(false);
  const def = BIRTHHUB_CHARACTERS[character] ?? BIRTHHUB_CHARACTERS.core;
  const expr = def.expressions[state] ?? def.expressions.idle;
  const dims = SIZE_MAP[size];

  return (
    <div
      className={cn(
        'bh-character relative inline-flex items-center justify-center shrink-0 select-none',
        dims.box,
        className
      )}
      data-character={def.id}
      data-state={state}
      role="img"
      aria-label={title || `${def.ariaLabel} (${expr.description})`}
      title={title || `${def.name} · ${def.role}`}
    >
      {showHalo && (
        <span
          aria-hidden="true"
          className="bh-character__halo pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle, rgba(${def.palette.primaryRgb}, 0.32) 0%, rgba(${def.palette.secondaryRgb}, 0.12) 55%, transparent 75%)`,
            opacity: expr.haloOpacity,
          }}
        />
      )}

      {!imgError ? (
        <img
          src={def.assets.svg}
          alt={def.name}
          width={dims.px}
          height={dims.px}
          onError={() => setImgError(true)}
          className="bh-character__svg relative z-10 w-full h-full object-contain drop-shadow-sm"
          style={{
            animation: expr.animation,
          }}
        />
      ) : (
        /* Fallback SVG vetorial local oficialmente aprovado */
        <svg
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="bh-character__svg relative z-10 w-full h-full"
        >
          <circle
            cx="32"
            cy="32"
            r="26"
            stroke={def.palette.primary}
            strokeWidth="2.5"
            strokeDasharray="10 6"
          />
          <circle
            cx="32"
            cy="32"
            r="17"
            stroke={def.palette.secondary}
            strokeWidth="2"
            opacity="0.85"
          />
          <circle cx="32" cy="32" r="7" fill={def.palette.primary} />
        </svg>
      )}

      {showStatusDot && (
        <span
          aria-hidden="true"
          className={cn(
            'bh-character__status absolute -bottom-0.5 -right-0.5 z-20 rounded-full ring-2 ring-surface',
            dims.dot
          )}
          style={{
            backgroundColor: expr.statusColor,
            boxShadow: `0 0 8px ${expr.statusColor}`,
          }}
        />
      )}

      {showBadge && (
        <span
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 px-1.5 py-0.5 rounded-full text-[9px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap border"
          style={{
            backgroundColor: '#14141A',
            color: def.palette.heading,
            borderColor: `rgba(${def.palette.primaryRgb}, 0.45)`,
          }}
        >
          {def.name}
        </span>
      )}
    </div>
  );
};

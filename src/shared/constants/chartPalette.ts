import type { CSSProperties } from 'react';

export const SINGLE = '#2A9D8F';

export const INK = {
  primary: '#E9C46A',
  muted: '#F4A261',
  axis: 'rgba(244, 162, 97, 0.45)',
  grid: 'rgba(42, 157, 143, 0.22)',
} as const;

export const tooltipStyle: CSSProperties = {
  backgroundColor: '#1D3742',
  border: '1px solid rgba(42, 157, 143, 0.45)',
  borderRadius: '8px',
  color: '#E9C46A',
  fontSize: '12px',
  boxShadow: '0 10px 28px rgba(15, 30, 36, 0.55)',
};

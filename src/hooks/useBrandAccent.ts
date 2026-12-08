import { useBrand } from '../contexts/BrandContext';

export function useBrandAccent() {
  const { activeBrand, brandInfo } = useBrand();
  const isAtlas = activeBrand === 'atlasgr';
  const isTotal = activeBrand === 'totaltrac';

  return {
    brand: activeBrand,
    brandConfig: brandInfo,
    isAtlas,
    isTotal,
    brandName: 'Birth Hub 360°',
    text: 'text-[var(--color-title)]',
    textSoft: 'text-[var(--color-subtitle)]',
    textHover: 'hover:text-[var(--color-title)]',
    bg: 'bg-brand',
    bgHover: 'hover:bg-brand-2',
    bgSoft: 'bg-brand/15',
    bgSofter: 'bg-brand/10',
    bgSoftStrong: 'bg-brand/20',
    border: 'border-brand',
    borderSoft: 'border-brand/30',
    borderStrong: 'border-brand',
    hoverBorder: 'hover:border-brand/55',
    borderHover: 'hover:border-brand/55',
    hoverBg: 'hover:bg-brand/20',
    selectedBg: 'bg-brand/25 border-brand',
    solidBg: 'bg-brand-active',
    gradient: 'from-[#2A9D8F] to-[#E76F51]',
    gradientVia: 'from-[#2A9D8F] via-[#E9C46A] to-[#E76F51]',
    gradientText:
      'text-transparent bg-clip-text bg-gradient-to-r from-[#2A9D8F] via-[#E9C46A] to-[#E76F51]',
    glow: 'shadow-[0_0_32px_rgba(42,157,143,0.35)] hover:shadow-[0_0_48px_rgba(231,111,81,0.45)]',
    glowShadow: 'shadow-[0_10px_28px_-5px_rgba(42,157,143,0.35)]',
    ringFocus: 'focus:ring-brand/50 focus:border-brand',
    blobA: 'bg-[#2A9D8F]/15',
    blobB: 'bg-[#E76F51]/12',
    hex: '#2A9D8F',
    accentHex: '#E76F51',
    goldHex: '#E9C46A',
  };
}

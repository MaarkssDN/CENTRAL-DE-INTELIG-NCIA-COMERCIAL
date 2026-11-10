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
    text: 'text-brand',
    textSoft: 'text-[#00D4FF]',
    textHover: 'hover:text-brand',
    bg: 'bg-brand',
    bgHover: 'hover:bg-brand-2',
    bgSoft: 'bg-brand/15',
    bgSofter: 'bg-brand/10',
    bgSoftStrong: 'bg-brand/20',
    border: 'border-brand',
    borderSoft: 'border-brand/30',
    borderStrong: 'border-brand',
    hoverBorder: 'hover:border-brand/50',
    borderHover: 'hover:border-brand/50',
    hoverBg: 'hover:bg-brand/20',
    selectedBg: 'bg-brand/25 border-brand',
    solidBg: 'bg-brand-active',
    gradient: 'from-[#00D4FF] to-[#FF2D9B]',
    gradientVia: 'from-[#00D4FF] via-[#FF2D9B] to-[#FFC107]',
    gradientText:
      'text-transparent bg-clip-text bg-gradient-to-r from-[#00D4FF] via-[#FF2D9B] to-[#FFC107]',
    glow: 'shadow-[0_0_32px_rgba(0,212,255,0.35)] hover:shadow-[0_0_48px_rgba(255,45,155,0.45)]',
    glowShadow: 'shadow-[0_10px_28px_-5px_rgba(0,212,255,0.35)]',
    ringFocus: 'focus:ring-brand/50 focus:border-brand',
    blobA: 'bg-[#00D4FF]/12',
    blobB: 'bg-[#FF2D9B]/10',
    hex: '#00D4FF',
    accentHex: '#FF2D9B',
    goldHex: '#FFC107',
  };
}

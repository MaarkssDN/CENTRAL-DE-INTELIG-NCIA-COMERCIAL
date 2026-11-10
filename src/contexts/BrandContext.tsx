/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { AUTHORIZED_LOGIN_DOMAINS } from '../config/access-policy';

export type Brand = 'birthhub360' | 'atlasgr' | 'totaltrac';

export interface BrandInfo {
  id: Brand;
  platformId: 'birthhub360';
  name: string;
  operatingSystemName: string;
  slogan: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  goldColor: string;
  badgeBg: string;
  badgeText: string;
  defaultDomain: string;
  emailDomains: string[];
  salesEmailPlaceholder: string;
}

export type BrandConfig = BrandInfo;

const CANONICAL_BIRTHHUB_INFO: Omit<BrandInfo, 'id'> = {
  platformId: 'birthhub360',
  name: 'Birth Hub 360°',
  operatingSystemName: 'Revenue Intelligence OS',
  slogan: 'Sistema Operacional de Revenue Intelligence',
  description:
    'Orquestração comercial B2B, inteligência de mercado, gerenciamento de risco de carga, scoring preditivo e automação de receitas com 9 agentes sintéticos.',
  primaryColor: '#00D4FF',
  accentColor: '#FF2D9B',
  goldColor: '#FFC107',
  badgeBg: 'bg-[#00D4FF]/15 text-[#00D4FF] border-[#00D4FF]/30',
  badgeText: 'Birth Hub 360°',
  defaultDomain: 'birthhub360.com.br',
  emailDomains: [...AUTHORIZED_LOGIN_DOMAINS],
  salesEmailPlaceholder: 'comercial@birthhub360.com.br',
};

export const BRAND_CONFIGS: Record<Brand, BrandInfo> = {
  birthhub360: {
    id: 'birthhub360',
    ...CANONICAL_BIRTHHUB_INFO,
  },
  atlasgr: {
    id: 'atlasgr',
    ...CANONICAL_BIRTHHUB_INFO,
  },
  totaltrac: {
    id: 'totaltrac',
    ...CANONICAL_BIRTHHUB_INFO,
  },
};

export function brandForEmail(email: string | null | undefined): Brand | null {
  if (!email) return null;
  const domain = email.toLowerCase().trim().split('@')[1] || '';
  if (domain === 'totaltrac.com.br' || domain.endsWith('.totaltrac.com.br')) return 'totaltrac';
  if (
    domain === 'atlasgr.com.br' ||
    domain.endsWith('.atlasgr.com.br') ||
    domain === 'birthhub360.com' ||
    domain === 'birthhub360.com.br' ||
    domain.endsWith('.birthhub360.com.br')
  ) {
    return 'atlasgr';
  }
  return null;
}

interface BrandContextType {
  activeBrand: Brand;
  setActiveBrand: (brand: Brand) => void;
  brandInfo: BrandInfo;
  brand: Brand;
  brandConfig: BrandInfo;
  setBrand: (brand: Brand) => void;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

function getInitialBrand(): Brand {
  if (typeof window === 'undefined') return 'atlasgr';
  try {
    const saved = window.localStorage.getItem('selectedBrand') || window.localStorage.getItem('cic_active_brand');
    if (saved === 'totaltrac') return 'totaltrac';
    if (saved === 'birthhub360') return 'birthhub360';
    return 'atlasgr';
  } catch {
    return 'atlasgr';
  }
}

export function BrandProvider({ children }: { children: ReactNode }) {
  const [activeBrand, setActiveBrandState] = useState<Brand>(getInitialBrand);
  const brandInfo = BRAND_CONFIGS[activeBrand] || BRAND_CONFIGS.birthhub360;

  const setActiveBrand = (next: Brand) => {
    setActiveBrandState(next);
    try {
      window.localStorage.setItem('selectedBrand', next);
      window.localStorage.setItem('cic_active_brand', next);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.brand = 'birthhub360';
    root.dataset.tenant = activeBrand;
    root.style.setProperty('--brand-primary', brandInfo.primaryColor);
    root.style.setProperty('--brand-accent', brandInfo.accentColor);
  }, [activeBrand, brandInfo]);

  return (
    <BrandContext.Provider
      value={{
        activeBrand,
        setActiveBrand,
        brandInfo,
        brand: activeBrand,
        brandConfig: brandInfo,
        setBrand: setActiveBrand,
      }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (context === undefined) {
    throw new Error('useBrand must be used within a BrandProvider');
  }
  return context;
}

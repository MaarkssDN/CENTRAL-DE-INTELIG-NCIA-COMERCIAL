/* eslint-disable react-refresh/only-export-components */
import type { FC } from 'react';

const BRAND = {
    cyan: '#00D4FF',
    pink: '#FF2D9B',
    gold: '#FFC107',
    iris: '#8B7DFF',
    dark: '#00D4FF',
} as const;

// ─── Símbolo base orbital Birth Hub 360° ───
function BrandSymbol({ x = 4, y = 5, scale = 0.85, fill = BRAND.cyan }: { x?: number; y?: number; scale?: number; fill?: string }) {
    return (
        <g transform={`translate(${x}, ${y}) scale(${scale})`}>
            <circle cx="24" cy="24" r="18" fill="none" stroke={fill} strokeWidth="2.5" strokeDasharray="72 18" />
            <ellipse cx="24" cy="24" rx="22" ry="9" transform="rotate(-28 24 24)" fill="none" stroke={BRAND.pink} strokeWidth="2" opacity="0.85" />
            <circle cx="24" cy="24" r="5" fill={BRAND.gold} />
            <circle cx="38" cy="13" r="3" fill={BRAND.cyan} />
        </g>
    );
}

export function GoogleLogo({ className = 'w-6 h-6' }: { className?: string }) {
    return (
        <svg viewBox="0 0 48 48" className={className} xmlns="http://www.w3.org/2000/svg" aria-label="Google">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        </svg>
    );
}

// ─── Tipos ───
export type ToolKey =
    | 'prospect'
    | 'intelligence'
    | 'sales'
    | 'revenue'
    | 'growth'
    | 'prospect_ai'
    | 'sales_cloud'
    | 'lead_engine'
    | 'revenue_os'
    | 'commercial_os';

interface ToolLogoProps {
    tool: ToolKey;
    className?: string;
    variant?: 'default' | 'white' | 'compact';
}

// ─── Dados de cada ferramenta ───
export const TOOL_DATA: Record<ToolKey, { label: string; accent: string }> = {
    prospect:      { label: 'Prospect',       accent: BRAND.cyan },
    intelligence:  { label: 'Intelligence',   accent: BRAND.iris },
    sales:         { label: 'Sales',          accent: BRAND.cyan },
    revenue:       { label: 'Revenue',        accent: BRAND.gold },
    growth:        { label: 'Growth',         accent: '#00E676' },
    prospect_ai:   { label: 'Prospect AI',    accent: BRAND.iris },
    sales_cloud:   { label: 'Sales Cloud',    accent: BRAND.cyan },
    lead_engine:   { label: 'Lead Engine',    accent: BRAND.pink },
    revenue_os:    { label: 'Revenue OS',     accent: BRAND.gold },
    commercial_os: { label: 'Commercial OS',  accent: BRAND.pink },
};

// ─── SVG Individual por Ferramenta (Birth Hub 360° + Sora) ───

export function ProspectLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 340 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.pink} letterSpacing="-0.5">Prospect</text>
        </svg>
    );
}

export function IntelligenceLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 370 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.iris} letterSpacing="-0.5">Intelligence</text>
        </svg>
    );
}

export function SalesLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 300 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.gold} letterSpacing="-0.5">Sales</text>
        </svg>
    );
}

export function RevenueLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 330 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.gold} letterSpacing="-0.5">Revenue</text>
        </svg>
    );
}

export function GrowthLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 320 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill="#00E676" letterSpacing="-0.5">Growth</text>
        </svg>
    );
}

export function ProspectAILogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 360 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.iris} letterSpacing="-0.5">Prospect AI</text>
        </svg>
    );
}

export function SalesCloudLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 370 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Sales Cloud</text>
        </svg>
    );
}

export function LeadEngineLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 370 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.pink} letterSpacing="-0.5">Lead Engine</text>
        </svg>
    );
}

export function RevenueOSLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 370 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.gold} letterSpacing="-0.5">Revenue OS</text>
        </svg>
    );
}

export function CommercialOSLogo({ className = 'h-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 390 50" className={className} xmlns="http://www.w3.org/2000/svg">
            <BrandSymbol x={2} y={3} scale={0.85} />
            <text x="52" y="31" fontFamily="Sora, sans-serif" fontWeight="800" fontSize="20" fill={BRAND.cyan} letterSpacing="-0.5">Birth Hub</text>
            <text x="165" y="31" fontFamily="Sora, sans-serif" fontWeight="700" fontSize="20" fill={BRAND.pink} letterSpacing="-0.5">Commercial OS</text>
        </svg>
    );
}

// ─── Componente Dinâmico (seleciona pelo key) ───
const LOGO_MAP: Record<ToolKey, FC<{ className?: string }>> = {
    prospect: ProspectLogo,
    intelligence: IntelligenceLogo,
    sales: SalesLogo,
    revenue: RevenueLogo,
    growth: GrowthLogo,
    prospect_ai: ProspectAILogo,
    sales_cloud: SalesCloudLogo,
    lead_engine: LeadEngineLogo,
    revenue_os: RevenueOSLogo,
    commercial_os: CommercialOSLogo,
};

export function ToolLogo({ tool, className = 'h-8' }: ToolLogoProps) {
    const LogoComponent = LOGO_MAP[tool];
    return <LogoComponent className={className} />;
}

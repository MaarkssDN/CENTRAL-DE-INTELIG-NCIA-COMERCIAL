/* eslint-disable react-refresh/only-export-components */
import type { FC, ReactNode } from 'react';

const PALETTE = {
    slate: '#264653',
    slateDeep: '#1B343E',
    teal: '#2A9D8F',
    gold: '#E9C46A',
    amber: '#F4A261',
    coral: '#E76F51',
    ivory: '#FEF8E8',
} as const;

function ModuleEmblemFrame({ accent, children }: { accent: string; children: ReactNode }) {
    return (
        <g transform="translate(2, 5)">
            <rect
                x="0"
                y="0"
                width="40"
                height="40"
                rx="11"
                fill={PALETTE.slate}
                stroke={accent}
                strokeWidth="1.5"
                strokeOpacity="0.55"
            />
            <rect
                x="2.5"
                y="2.5"
                width="35"
                height="35"
                rx="8.5"
                fill="none"
                stroke={PALETTE.ivory}
                strokeWidth="0.7"
                strokeOpacity="0.16"
            />
            {children}
        </g>
    );
}

function renderToolWordmark(
    viewBoxWidth: number,
    accent: string,
    moduleLabel: string,
    emblem: ReactNode,
    className: string,
) {
    return (
        <svg viewBox={`0 0 ${viewBoxWidth} 50`} className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`Birth Hub ${moduleLabel}`}>
            <ModuleEmblemFrame accent={accent}>{emblem}</ModuleEmblemFrame>
            <text
                x="52"
                y="31"
                fontFamily="Sora, sans-serif"
                fontWeight="800"
                fontSize="19.5"
                fill={PALETTE.teal}
                letterSpacing="-0.45"
            >
                Birth Hub
            </text>
            <circle cx="152" cy="25" r="2.2" fill={PALETTE.amber} />
            <text
                x="162"
                y="31"
                fontFamily="Sora, sans-serif"
                fontWeight="700"
                fontSize="19.5"
                fill={accent}
                letterSpacing="-0.45"
            >
                {moduleLabel}
            </text>
        </svg>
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

export const TOOL_DATA: Record<ToolKey, { label: string; accent: string }> = {
    prospect:      { label: 'Prospect',       accent: PALETTE.coral },
    intelligence:  { label: 'Intelligence',   accent: PALETTE.gold },
    sales:         { label: 'Sales',          accent: PALETTE.amber },
    revenue:       { label: 'Revenue',        accent: PALETTE.gold },
    growth:        { label: 'Growth',         accent: PALETTE.teal },
    prospect_ai:   { label: 'Prospect AI',    accent: PALETTE.amber },
    sales_cloud:   { label: 'Sales Cloud',    accent: PALETTE.teal },
    lead_engine:   { label: 'Lead Engine',    accent: PALETTE.coral },
    revenue_os:    { label: 'Revenue OS',     accent: PALETTE.gold },
    commercial_os: { label: 'Commercial OS',  accent: PALETTE.coral },
};

/** Prospect — Precision magnifying loupe locked onto a coral lead beacon */
export function ProspectLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        335,
        PALETTE.coral,
        'Prospect',
        <>
            <circle cx="17.5" cy="17.5" r="8.5" fill={PALETTE.teal} fillOpacity="0.25" stroke={PALETTE.gold} strokeWidth="2.1" />
            <circle cx="17.5" cy="17.5" r="3.2" fill={PALETTE.coral} />
            <path d="M24 24L30.5 30.5" stroke={PALETTE.amber} strokeWidth="2.8" strokeLinecap="round" />
        </>,
        className,
    );
}

/** Intelligence — Precision cognitive processor with golden neural core */
export function IntelligenceLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        365,
        PALETTE.gold,
        'Intelligence',
        <>
            <rect x="11" y="11" width="18" height="18" rx="4" fill={PALETTE.teal} fillOpacity="0.28" stroke={PALETTE.gold} strokeWidth="1.9" />
            <path d="M20 14.5L21.5 18.5L25.5 20L21.5 21.5L20 25.5L18.5 21.5L14.5 20L18.5 18.5Z" fill={PALETTE.gold} />
            <path d="M16 7V11M24 7V11M16 29V33M24 29V33M7 16H11M7 24H11M29 16H33M29 24H33" stroke={PALETTE.amber} strokeWidth="1.8" strokeLinecap="round" />
        </>,
        className,
    );
}

/** Sales — Staggered 3-column Kanban pipeline with conversion tick */
export function SalesLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        295,
        PALETTE.amber,
        'Sales',
        <>
            <rect x="8.5" y="10" width="6" height="20" rx="2" fill={PALETTE.teal} />
            <rect x="17" y="10" width="6" height="14" rx="2" fill={PALETTE.gold} />
            <rect x="25.5" y="10" width="6" height="9" rx="2" fill={PALETTE.coral} />
            <path d="M25.5 25.5L28 28L32.5 23.5" fill="none" stroke={PALETTE.ivory} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>,
        className,
    );
}

/** Revenue — Ascending financial columns with golden summit bar */
export function RevenueLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        330,
        PALETTE.gold,
        'Revenue',
        <>
            <rect x="9" y="22" width="5.5" height="9" rx="1.8" fill={PALETTE.teal} />
            <rect x="17.25" y="16.5" width="5.5" height="14.5" rx="1.8" fill={PALETTE.amber} />
            <rect x="25.5" y="10" width="5.5" height="21" rx="1.8" fill={PALETTE.gold} />
            <path d="M10 17L19 11L29 8" fill="none" stroke={PALETTE.coral} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>,
        className,
    );
}

/** Growth — Sweeping trajectory curve with milestone apex */
export function GrowthLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        318,
        PALETTE.teal,
        'Growth',
        <>
            <path d="M9 28.5C14 27 17.5 22 21 17.5C23.8 14 26.5 12 30.5 11" fill="none" stroke={PALETTE.teal} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M25.5 10.5H31V16" fill="none" stroke={PALETTE.gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="15" cy="24.5" r="2.3" fill={PALETTE.amber} />
            <circle cx="22.5" cy="16" r="2.5" fill={PALETTE.coral} />
        </>,
        className,
    );
}

/** Prospect AI — Lens + golden spark synthesis mark */
export function ProspectAILogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        360,
        PALETTE.amber,
        'Prospect AI',
        <>
            <circle cx="17" cy="18" r="8" fill={PALETTE.teal} fillOpacity="0.22" stroke={PALETTE.teal} strokeWidth="2" />
            <path d="M23 24L29.5 30.5" stroke={PALETTE.amber} strokeWidth="2.5" strokeLinecap="round" />
            <path d="M27.5 8.5L28.7 11.8L32 13L28.7 14.2L27.5 17.5L26.3 14.2L23 13L26.3 11.8Z" fill={PALETTE.gold} />
        </>,
        className,
    );
}

/** Sales Cloud — Architectural cloud crest with teal pipeline sync */
export function SalesCloudLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        368,
        PALETTE.teal,
        'Sales Cloud',
        <>
            <path
                d="M12.5 27H27.5C30.2 27 32 25.1 32 22.6C32 20.3 30.3 18.4 28 18.2C27.2 14.2 23.7 11.5 19.6 11.5C15.5 11.5 12.2 14.4 11.6 18.3C9.5 18.7 8 20.5 8 22.7C8 25.1 10 27 12.5 27Z"
                fill={PALETTE.teal}
                fillOpacity="0.3"
                stroke={PALETTE.gold}
                strokeWidth="1.9"
                strokeLinejoin="round"
            />
            <path d="M16 21.5L19.5 18L23 21.5M19.5 18V24.5" fill="none" stroke={PALETTE.coral} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>,
        className,
    );
}

/** Lead Engine — Precision funnel feeding a coral qualification gem */
export function LeadEngineLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        368,
        PALETTE.coral,
        'Lead Engine',
        <>
            <path d="M9.5 11H30.5L23 20.5V28.5L17 26V20.5L9.5 11Z" fill={PALETTE.amber} fillOpacity="0.28" stroke={PALETTE.gold} strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="20" cy="14.5" r="2.1" fill={PALETTE.coral} />
            <circle cx="20" cy="31" r="2" fill={PALETTE.teal} />
        </>,
        className,
    );
}

/** Revenue OS — Stacked ledger architecture with rising pulse */
export function RevenueOSLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        368,
        PALETTE.gold,
        'Revenue OS',
        <>
            <path d="M20 9L31 14.8L20 20.6L9 14.8Z" fill={PALETTE.gold} fillOpacity="0.32" stroke={PALETTE.gold} strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M9 20.8L20 26.6L31 20.8" fill="none" stroke={PALETTE.teal} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M9 26.2L20 32L31 26.2" fill="none" stroke={PALETTE.coral} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </>,
        className,
    );
}

/** Commercial OS — Modular bento command tiles in all 5 palette accents */
export function CommercialOSLogo({ className = 'h-8' }: { className?: string }) {
    return renderToolWordmark(
        390,
        PALETTE.coral,
        'Commercial OS',
        <>
            <rect x="9" y="9" width="9.5" height="12" rx="2.4" fill={PALETTE.teal} />
            <rect x="21.5" y="9" width="9.5" height="8" rx="2.4" fill={PALETTE.gold} />
            <rect x="9" y="23.5" width="9.5" height="7.5" rx="2.4" fill={PALETTE.amber} />
            <rect x="21.5" y="19.5" width="9.5" height="11.5" rx="2.4" fill={PALETTE.coral} />
        </>,
        className,
    );
}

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

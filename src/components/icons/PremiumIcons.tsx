import type { SVGProps } from 'react';

export type PremiumIconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function svgProps({ size = 20, className, ...rest }: PremiumIconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
    ...rest,
  };
}

/** Painel Central — Bento architectural command layout */
export function NavDashboardIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="3" width="8" height="10" rx="2.2" fill="currentColor" fillOpacity="0.18" />
      <rect x="13" y="3" width="8" height="6" rx="2.2" fill="#E9C46A" fillOpacity="0.32" />
      <rect x="13" y="11" width="8" height="10" rx="2.2" fill="currentColor" fillOpacity="0.14" />
      <rect x="3" y="15" width="8" height="6" rx="2.2" fill="#E76F51" fillOpacity="0.26" />
    </svg>
  );
}

/** Prospecção — Precision magnifying loupe with target beacon */
export function NavProspectIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="10.5" cy="10.5" r="7" fill="currentColor" fillOpacity="0.16" />
      <circle cx="10.5" cy="10.5" r="3" strokeOpacity="0.7" />
      <circle cx="10.5" cy="10.5" r="1.2" fill="#E76F51" stroke="none" />
      <path d="M15.8 15.8L21 21" strokeWidth="2.1" />
      <path d="M10.5 5.5V7M10.5 14V15.5M5.5 10.5H7M14 10.5H15.5" strokeOpacity="0.65" />
    </svg>
  );
}

/** Pipeline CRM — Staggered 3-column Kanban board */
export function NavPipelineIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="4" width="4.8" height="16" rx="1.6" fill="currentColor" fillOpacity="0.22" />
      <rect x="9.6" y="4" width="4.8" height="11.5" rx="1.6" fill="#E9C46A" fillOpacity="0.3" />
      <rect x="16.2" y="4" width="4.8" height="7.5" rx="1.6" fill="#E76F51" fillOpacity="0.3" />
      <path d="M16.5 16.5L18.2 18.2L21.5 14.8" />
    </svg>
  );
}

/** Decisores — Executive decision-makers silhouette */
export function NavDecisionMakersIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="9.2" cy="8" r="3.4" fill="currentColor" fillOpacity="0.2" />
      <path d="M3 19.5C3.6 15.8 6.1 14 9.2 14C12.3 14 14.8 15.8 15.4 19.5" fill="currentColor" fillOpacity="0.14" />
      <circle cx="16.5" cy="9.2" r="2.5" fill="#E9C46A" fillOpacity="0.28" />
      <path d="M16.2 14.5C18.7 14.7 20.5 16.3 21 19.5" />
    </svg>
  );
}

/** Empresas — Architectural corporate twin towers */
export function NavCompaniesIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4 20.5V5.5C4 4.7 4.7 4 5.5 4H12.5C13.3 4 14 4.7 14 5.5V20.5" fill="currentColor" fillOpacity="0.18" />
      <path d="M14 10H18.5C19.3 10 20 10.7 20 11.5V20.5" fill="#E9C46A" fillOpacity="0.22" />
      <path d="M2.5 20.5H21.5" />
      <path d="M7.5 8H10.5M7.5 11.5H10.5M7.5 15H10.5M17 13.5H17.2M17 16.8H17.2" />
    </svg>
  );
}

/** Agenda — Daily activity pulse card */
export function NavAgendaIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="4" width="18" height="16" rx="3.2" fill="currentColor" fillOpacity="0.16" />
      <path d="M6.5 12.5H9.2L10.9 8.5L13.3 15.5L15 11.5H17.5" />
    </svg>
  );
}

/** Analytics — Ascending columns with curved growth line */
export function NavAnalyticsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3.5" y="13.5" width="3.8" height="6.5" rx="1.2" fill="currentColor" fillOpacity="0.22" />
      <rect x="10.1" y="10" width="3.8" height="10" rx="1.2" fill="#E9C46A" fillOpacity="0.3" />
      <rect x="16.7" y="6.5" width="3.8" height="13.5" rx="1.2" fill="#E76F51" fillOpacity="0.26" />
      <path d="M4 10L10.5 6.2L15 7.4L20.5 3.5" />
      <path d="M17.5 3.5H20.5V6.5" />
    </svg>
  );
}

/** Win/Loss — Sculpted trophy cup & outcome split */
export function NavWinLossIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M7.5 4.5H16.5V10C16.5 12.6 14.5 14.5 12 14.5C9.5 14.5 7.5 12.6 7.5 10V4.5Z" fill="#E9C46A" fillOpacity="0.28" />
      <path d="M7.5 6.5H4.5V8.5C4.5 10.2 5.8 11.3 7.5 11.3M16.5 6.5H19.5V8.5C19.5 10.2 18.2 11.3 16.5 11.3" />
      <path d="M12 14.5V18.5M8.5 20H15.5" />
    </svg>
  );
}

/** Calendário — Crisp monthly calendar with active milestone */
export function NavCalendarIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" fillOpacity="0.14" />
      <path d="M3 9.5H21" />
      <path d="M8 3V6.5M16 3V6.5" />
      <rect x="7" y="12.5" width="3.2" height="3.2" rx="0.8" fill="#E76F51" stroke="none" />
      <circle cx="14.5" cy="14.1" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="17.8" r="1.2" fill="currentColor" fillOpacity="0.55" stroke="none" />
      <circle cx="8.6" cy="17.8" r="1.2" fill="currentColor" fillOpacity="0.55" stroke="none" />
    </svg>
  );
}

/** Notificações — Architectural chime bell */
export function NavNotificationsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M6.2 10.5C6.2 7.2 8.8 4.5 12 4.5C15.2 4.5 17.8 7.2 17.8 10.5C17.8 14.3 19.2 15.8 19.8 16.6H4.2C4.8 15.8 6.2 14.3 6.2 10.5Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M9.6 19.2C10.1 20.2 11 20.8 12 20.8C13 20.8 13.9 20.2 14.4 19.2" />
      <circle cx="18" cy="6" r="2.2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

/** Comercial Inteligente — Executive revenue compass & forecast */
export function NavCommercialIntelIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
      <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" fill="#E9C46A" fillOpacity="0.38" />
      <circle cx="12" cy="12" r="1.2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

/** Roleplay — Studio voice headset with live audio wave */
export function NavRoleplayIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.5 13V11.5C4.5 7.4 7.9 4 12 4C16.1 4 19.5 7.4 19.5 11.5V13" />
      <rect x="3" y="12" width="3.8" height="6.2" rx="1.6" fill="currentColor" fillOpacity="0.24" />
      <rect x="17.2" y="12" width="3.8" height="6.2" rx="1.6" fill="currentColor" fillOpacity="0.24" />
      <path d="M10 13.5V16.5M12 11.5V18.5M14 13.5V16.5" stroke="#E9C46A" />
    </svg>
  );
}

/** Matriz de Qualificação — Precision 2x2 scorecard quadrant */
export function NavQualificationMatrixIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="1.8" fill="currentColor" fillOpacity="0.14" />
      <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="1.8" fill="#E9C46A" fillOpacity="0.34" />
      <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="1.8" fill="currentColor" fillOpacity="0.14" />
      <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="1.8" fill="currentColor" fillOpacity="0.2" />
      <path d="M15.4 7.2L16.6 8.4L18.8 6" />
    </svg>
  );
}

/** Matriz de Objeções — Layered defense shield with counter-check */
export function NavObjectionsMatrixIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 3L19.5 6V11.8C19.5 16.5 16.2 19.9 12 21.2C7.8 19.9 4.5 16.5 4.5 11.8V6L12 3Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M8.8 12.2L11 14.4L15.6 9.8" />
    </svg>
  );
}

/** Chatbook — Overlapping editorial dialogue bubbles */
export function NavChatbookIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4 6.2C4 5 5 4 6.2 4H16.8C18 4 19 5 19 6.2V13.8C19 15 18 16 16.8 16H9.2L5 19.5V16H6.2C5 16 4 15 4 13.8V6.2Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M8 8.8H15M8 12H12.2" />
    </svg>
  );
}

/** Hub de IA — Faceted intelligence diamond spark */
export function NavAiHubIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 3C12.8 7.8 14.2 9.2 19 10C14.2 10.8 12.8 12.2 12 17C11.2 12.2 9.8 10.8 5 10C9.8 9.2 11.2 7.8 12 3Z" fill="#E9C46A" fillOpacity="0.34" />
      <path d="M18.5 15.5C18.8 17.2 19.3 17.7 21 18C19.3 18.3 18.8 18.8 18.5 20.5C18.2 18.8 17.7 18.3 16 18C17.7 17.7 18.2 17.2 18.5 15.5Z" fill="#E76F51" fillOpacity="0.45" />
    </svg>
  );
}

/** Market Intelligence — Meridian globe with signal pin */
export function NavMarketIntelIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.15" />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.5" />
      <path d="M3.8 12H20.2M5.4 7.8H18.6M5.4 16.2H18.6" strokeOpacity="0.7" />
      <circle cx="16.5" cy="7.5" r="2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

/** Academy — Open editorial playbook with golden bookmark */
export function NavAcademyIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M3 5.5C3 4.7 3.7 4 4.5 4H9.5C10.9 4 12 5.1 12 6.5V20C12 18.8 10.9 18 9.5 18H4.5C3.7 18 3 17.3 3 16.5V5.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M21 5.5C21 4.7 20.3 4 19.5 4H14.5C13.1 4 12 5.1 12 6.5V20C12 18.8 13.1 18 14.5 18H19.5C20.3 18 21 17.3 21 16.5V5.5Z" fill="#E9C46A" fillOpacity="0.22" />
      <path d="M15.5 4V10L17.2 8.7L18.9 10V4" />
    </svg>
  );
}

/** Guia Bitrix24 — Stacked isometric integration planes */
export function NavBitrixGuideIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <polygon points="12,3.5 21,8 12,12.5 3,8" fill="#E9C46A" fillOpacity="0.3" />
      <path d="M3 12.2L12 16.7L21 12.2" />
      <path d="M3 16.4L12 20.9L21 16.4" strokeOpacity="0.7" />
    </svg>
  );
}

/** Integrações — Interlocking API bridge plug */
export function NavIntegrationsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M9.5 6.5L14.5 11.5L11.5 14.5C9.8 16.2 7.1 16.2 5.4 14.5L4.5 13.6L9.5 6.5Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M14.5 17.5L9.5 12.5L12.5 9.5C14.2 7.8 16.9 7.8 18.6 9.5L19.5 10.4L14.5 17.5Z" fill="#E9C46A" fillOpacity="0.24" />
      <path d="M12.5 5L14.8 2.7M16.2 8.7L18.5 6.4M4.5 19.5L7.5 16.5" />
    </svg>
  );
}

/** Relatórios IA — Executive analytics dossier */
export function NavReportsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M6 3.5H14.5L19 8V19.5C19 20.3 18.3 21 17.5 21H6.5C5.7 21 5 20.3 5 19.5V4.5C5 3.9 5.4 3.5 6 3.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M14 3.5V8.5H19" />
      <path d="M8.5 17V14M12 17V11.5M15.5 17V13" />
    </svg>
  );
}

/** Base de Conhecimento — Layered archive vault cylinders */
export function NavKnowledgeIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#E9C46A" fillOpacity="0.28" />
      <path d="M4.5 6.2V12.2C4.5 13.7 7.9 15 12 15C16.1 15 19.5 13.7 19.5 12.2V6.2" fill="currentColor" fillOpacity="0.14" />
      <path d="M4.5 12.2V17.8C4.5 19.3 7.9 20.6 12 20.6C16.1 20.6 19.5 19.3 19.5 17.8V12.2" />
    </svg>
  );
}

/** Editor de Documentos — Editorial page with crisp nib */
export function NavDocEditorIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="4.5" y="3.5" width="13.5" height="17" rx="2.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M8 8.5H14.5M8 12H12.5M8 15.5H11" />
      <path d="M14.5 18.5L20 13L18 11L12.5 16.5L12 19L14.5 18.5Z" fill="#E9C46A" fillOpacity="0.38" />
    </svg>
  );
}

/** Automações — Trigger-to-action relay nodes */
export function NavAutomationsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="4" width="6.5" height="6.5" rx="2" fill="currentColor" fillOpacity="0.2" />
      <rect x="14.5" y="13.5" width="6.5" height="6.5" rx="2" fill="#E9C46A" fillOpacity="0.32" />
      <path d="M9.5 7.2H14.5C16.2 7.2 17.5 8.5 17.5 10.2V13.5" />
      <path d="M7.5 14L5 17.5H7.8L6.5 21L10.5 16.6H7.6L7.5 14Z" fill="#E76F51" fillOpacity="0.45" />
    </svg>
  );
}

/** Consumo de IA — Precision meter gauge */
export function NavAiUsageIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.2 17.2A9 9 0 1 1 19.8 17.2" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 14L16.2 9.5" stroke="#E76F51" strokeWidth="2" />
      <circle cx="12" cy="14" r="2" fill="#E9C46A" />
      <path d="M6.5 18.5H17.5" strokeOpacity="0.65" />
    </svg>
  );
}

/** Extrator Bitrix24 — Structured data export tray */
export function NavExtractorIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4 15.5V18.5C4 19.6 4.9 20.5 6 20.5H18C19.1 20.5 20 19.6 20 18.5V15.5" fill="currentColor" fillOpacity="0.14" />
      <path d="M12 3.5V14.5" />
      <path d="M8 10.8L12 14.8L16 10.8" />
    </svg>
  );
}

/** Equipe — Governance team & admin crest */
export function NavTeamIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="9.5" cy="8" r="3.2" fill="currentColor" fillOpacity="0.2" />
      <path d="M3.5 19.5C4.2 16 6.5 14.2 9.5 14.2C12.5 14.2 14.8 16 15.5 19.5" fill="currentColor" fillOpacity="0.14" />
      <circle cx="18" cy="12" r="2.6" fill="#E9C46A" fillOpacity="0.34" />
      <path d="M18 8.2V9.2M18 14.8V15.8M14.2 12H15.2M20.8 12H21.8" />
    </svg>
  );
}

/** Configurações — Precision dual control sliders */
export function NavSettingsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4 7H8M13 7H20M4 12H13M18 12H20M4 17H9M14 17H20" />
      <circle cx="10.5" cy="7" r="2.3" fill="#E9C46A" fillOpacity="0.38" />
      <circle cx="15.5" cy="12" r="2.3" fill="currentColor" fillOpacity="0.24" />
      <circle cx="11.5" cy="17" r="2.3" fill="#E76F51" fillOpacity="0.34" />
    </svg>
  );
}

/** KPI: Leads Qualificados — Target funnel badge */
export function KpiLeadsIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.16" />
      <circle cx="12" cy="12" r="4.8" fill="#E9C46A" fillOpacity="0.22" />
      <circle cx="12" cy="12" r="1.8" fill="#E76F51" stroke="none" />
      <path d="M17.5 6.5L13.5 10.5" />
    </svg>
  );
}

/** KPI: Taxa de Conversão — Handshake / closing gauge */
export function KpiConversionIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="8" cy="8.5" r="2.3" fill="#E9C46A" fillOpacity="0.35" />
      <circle cx="16" cy="15.5" r="2.3" fill="#E76F51" fillOpacity="0.35" />
      <path d="M17.5 6.5L6.5 17.5" strokeWidth="2" />
      <path d="M14 6.5H17.5V10" />
    </svg>
  );
}

/** KPI: Atividades Pendentes — Clipboard schedule checklist */
export function KpiPendingIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="4.5" y="4.5" width="15" height="16.5" rx="2.8" fill="currentColor" fillOpacity="0.16" />
      <rect x="8.5" y="2.8" width="7" height="3.2" rx="1.2" fill="#E9C46A" fillOpacity="0.4" />
      <path d="M8.5 11.2L10 12.6L12.8 9.8M8.5 16H15.5" />
    </svg>
  );
}

/** KPI: Fechados no Mês — Certified deal seal */
export function KpiClosedIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 3L14.5 5.2L17.8 5.2L18.8 8.4L21.3 10.5L20 13.6L20.5 16.9L17.4 18.2L15.6 21L12.4 20.1L9.2 21L7.4 18.2L4.3 16.9L4.8 13.6L3.5 10.5L6 8.4L7 5.2L10.3 5.2L12 3Z" fill="#E9C46A" fillOpacity="0.26" />
      <path d="M9 12.2L11.2 14.4L15.5 10" />
    </svg>
  );
}

/** Clock & Chronometer — Architectural analog timepiece */
export function ChronometerIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="13" r="8" fill="currentColor" fillOpacity="0.16" />
      <path d="M9.5 2.5H14.5M12 2.5V5M18 6.5L19.5 5" />
      <path d="M12 13V8.8M12 13L15.2 14.8" />
      <circle cx="12" cy="13" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Activity Type: Phone */
export function ActPhoneIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M6.4 4.2H9.2L10.6 8.2L8.7 9.8C9.8 12.1 11.9 14.2 14.2 15.3L15.8 13.4L19.8 14.8V17.6C19.8 18.8 18.8 19.8 17.6 19.8C10.2 19.8 4.2 13.8 4.2 6.4C4.2 5.2 5.2 4.2 6.4 4.2Z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

/** Activity Type: Email */
export function ActMailIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="currentColor" fillOpacity="0.16" />
      <path d="M4.2 7L12 12.8L19.8 7" />
    </svg>
  );
}

/** Activity Type: WhatsApp / Message */
export function ActWhatsAppIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 3.8C7.5 3.8 3.8 7.3 3.8 11.7C3.8 13.4 4.4 15 5.3 16.3L4.2 20.2L8.3 19.1C9.5 19.7 10.7 20 12 20C16.5 20 20.2 16.3 20.2 11.9C20.2 7.3 16.5 3.8 12 3.8Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M8.8 11.8H8.9M12 11.8H12.1M15.2 11.8H15.3" strokeWidth="2.4" />
    </svg>
  );
}

/** Activity Type: Visit / Pin */
export function ActVisitIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 15.2 12 21 12 21Z" fill="currentColor" fillOpacity="0.18" />
      <circle cx="12" cy="10" r="2.5" fill="#E9C46A" fillOpacity="0.5" />
    </svg>
  );
}

/** Activity Type: Follow-up */
export function ActFollowUpIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M19.5 10A7.8 7.8 0 0 0 6.2 6.8L4 9" />
      <path d="M4 4.8V9H8.2" />
      <path d="M4.5 14A7.8 7.8 0 0 0 17.8 17.2L20 15" />
      <path d="M20 19.2V15H15.8" />
    </svg>
  );
}

/** Activity Type: Task Check */
export function ActTaskIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" fill="currentColor" fillOpacity="0.16" />
      <path d="M8.2 12.2L10.8 14.8L16 9.2" />
    </svg>
  );
}

/** Theme Toggle: Sculpted Radiant Sun */
export function SunThemeIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="4.5" fill="currentColor" fillOpacity="0.28" />
      <path d="M12 2.5V4.8M12 19.2V21.5M4.8 12H2.5M21.5 12H19.2M5.6 5.6L7.2 7.2M16.8 16.8L18.4 18.4M18.4 5.6L16.8 7.2M7.2 16.8L5.6 18.4" />
    </svg>
  );
}

/** Theme Toggle: Sculpted Crescent Moon */
export function MoonThemeIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M19.8 14.5A7.8 7.8 0 0 1 9.5 4.2A8.2 8.2 0 1 0 19.8 14.5Z" fill="currentColor" fillOpacity="0.24" />
      <circle cx="17.2" cy="6.2" r="1.2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

/** Live Signal Connected */
export function LiveConnectedIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.2 9.5A11 11 0 0 1 19.8 9.5" strokeOpacity="0.6" />
      <path d="M7.2 12.8A6.8 6.8 0 0 1 16.8 12.8" />
      <circle cx="12" cy="16.8" r="2" fill="currentColor" />
    </svg>
  );
}

/** Live Signal Offline */
export function LiveOfflineIcon(props: PremiumIconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.2 9.5A11 11 0 0 1 19.8 9.5" strokeOpacity="0.45" />
      <path d="M7.2 12.8A6.8 6.8 0 0 1 16.8 12.8" strokeOpacity="0.45" />
      <circle cx="12" cy="16.8" r="1.8" fill="currentColor" fillOpacity="0.55" />
      <path d="M4 4L20 20" stroke="#E76F51" />
    </svg>
  );
}

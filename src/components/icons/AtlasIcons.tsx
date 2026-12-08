import type { SVGProps } from 'react';

export type AtlasIconProps = SVGProps<SVGSVGElement>;

function base(props: AtlasIconProps) {
  return {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...props,
  };
}

export function IconHome(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 10.5L12 4.5L18.5 10.5V19.5H5.5V10.5Z" fill="currentColor" fillOpacity="0.16" stroke="none" />
      <path d="M3.5 11.2L11.2 4.3A1.2 1.2 0 0 1 12.8 4.3L20.5 11.2" />
      <path d="M5.8 9.6V19A1 1 0 0 0 6.8 20H10V15A1 1 0 0 1 11 14H13A1 1 0 0 1 14 15V20H17.2A1 1 0 0 0 18.2 19V9.6" />
    </svg>
  );
}

export function IconBuilding(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 20V5.8A1 1 0 0 1 5.5 4.8H12.5A1 1 0 0 1 13.5 5.8V20" fill="currentColor" fillOpacity="0.18" />
      <path d="M13.5 10H18.5A1 1 0 0 1 19.5 11V20" fill="#E9C46A" fillOpacity="0.22" />
      <path d="M2.5 20H21.5M7.5 8.5H10.5M7.5 12H10.5M7.5 15.5H10.5M16.5 13.5H16.6M16.5 16.5H16.6" />
    </svg>
  );
}

export function IconContacts(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9" cy="8" r="3.2" fill="currentColor" fillOpacity="0.2" />
      <path d="M3 19.5C3.7 16 6 14.3 9 14.3C12 14.3 14.3 16 15 19.5" fill="currentColor" fillOpacity="0.12" />
      <circle cx="16.5" cy="9" r="2.4" fill="#E9C46A" fillOpacity="0.28" />
      <path d="M16 14.6C18.6 14.9 20.4 16.5 21 19.5" />
    </svg>
  );
}

export function IconPipeline(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.2" y="12.5" width="4.6" height="7.5" rx="1.4" fill="currentColor" fillOpacity="0.22" />
      <rect x="9.7" y="8" width="4.6" height="12" rx="1.4" fill="#E9C46A" fillOpacity="0.28" />
      <rect x="16.2" y="4" width="4.6" height="16" rx="1.4" fill="#E76F51" fillOpacity="0.28" />
    </svg>
  );
}

export function IconActivity(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="4" width="18" height="16" rx="3.4" fill="currentColor" fillOpacity="0.15" />
      <path d="M6.5 12.5H9.2L11 8.5L13.3 15.5L15 11.5H17.5" />
    </svg>
  );
}

export function IconRadar(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="4.8" strokeOpacity="0.6" />
      <path d="M12 12L17.5 6.8" />
      <circle cx="12" cy="12" r="1.4" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconSparkle(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M12 3C12.7 7.1 14.1 9.3 16.4 10.6C18 11.5 19.6 11.9 21 12C16.9 12.7 14.7 14.1 13.4 16.4C12.5 18 12.1 19.6 12 21C11.3 16.9 9.9 14.7 7.6 13.4C6 12.5 4.4 12.1 3 12C7.1 11.3 9.3 9.9 10.6 7.6C11.5 6 11.9 4.4 12 3Z"
        fill="#E9C46A"
        fillOpacity="0.34"
      />
      <circle cx="18.5" cy="5.5" r="1.1" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconBrain(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.6" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 9L13 11L15 12L13 13L12 15L11 13L9 12L11 11Z" fill="#E9C46A" stroke="none" />
      <path d="M9.5 3.5V6.5M14.5 3.5V6.5M9.5 17.5V20.5M14.5 17.5V20.5M3.5 9.5H6.5M3.5 14.5H6.5M17.5 9.5H20.5M17.5 14.5H20.5" />
    </svg>
  );
}

export function IconSearch(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="10.8" cy="10.8" r="6.8" fill="currentColor" fillOpacity="0.16" />
      <path d="M20 20L15.8 15.8" strokeWidth="2.1" />
    </svg>
  );
}

export function IconBell(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 10.5A6 6 0 0 1 18 10.5C18 14.3 19.3 15.8 20 16.6A0.7 0.7 0 0 1 19.4 17.8H4.6A0.7 0.7 0 0 1 4 16.6C4.7 15.8 6 14.3 6 10.5Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M9.6 19.8A2.4 2.4 0 0 0 14.4 19.8" />
      <circle cx="17.5" cy="6" r="1.8" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconChevronsLeft(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.5 5L8 12L14.5 19" />
      <path d="M19 5L12.5 12L19 19" strokeOpacity="0.55" />
    </svg>
  );
}

export function IconArrowRight(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 12H19" />
      <path d="M13.5 6.5L19.5 12L13.5 17.5" />
    </svg>
  );
}

export function IconCheck(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 12.8L9.3 17.5L19.5 6.5" strokeWidth="2.1" />
    </svg>
  );
}

export function IconTarget(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.14" />
      <circle cx="12" cy="12" r="4.8" fill="#E9C46A" fillOpacity="0.22" />
      <circle cx="12" cy="12" r="1.6" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconBolt(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 3L5.5 13.2A0.7 0.7 0 0 0 6.1 14.3H11L10 21L17.9 10.4A0.7 0.7 0 0 0 17.3 9.3H13Z" fill="#E9C46A" fillOpacity="0.32" />
    </svg>
  );
}

export function IconLogout(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10.5 20H6A1.5 1.5 0 0 1 4.5 18.5V5.5A1.5 1.5 0 0 1 6 4H10.5" />
      <path d="M15.5 16L20 12L15.5 8" />
      <path d="M20 12H9.5" />
    </svg>
  );
}

export function IconUser(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="8.2" r="3.4" fill="currentColor" fillOpacity="0.2" />
      <path d="M5 19.4C5.8 15.8 8.2 14 12 14C15.8 14 18.2 15.8 19 19.4" fill="currentColor" fillOpacity="0.14" />
    </svg>
  );
}

export function IconClock(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 7.5V12L15.2 14" />
      <circle cx="12" cy="12" r="1.2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconMenu(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.5H20M4 12H20M4 17.5H15" />
    </svg>
  );
}

export function IconGrid(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="7.2" height="7.2" rx="1.8" fill="currentColor" fillOpacity="0.22" />
      <rect x="13.3" y="3.5" width="7.2" height="7.2" rx="1.8" fill="#E9C46A" fillOpacity="0.28" />
      <rect x="3.5" y="13.3" width="7.2" height="7.2" rx="1.8" fill="#E76F51" fillOpacity="0.24" />
      <rect x="13.3" y="13.3" width="7.2" height="7.2" rx="1.8" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

export function IconTrendUp(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 16.5L9.5 11L13 14.5L20 7" />
      <path d="M14.5 7H20V12.5" />
      <circle cx="9.5" cy="11" r="1.5" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconPhone(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.3 4H8.7L10 7.6L8.3 9.1A11.5 11.5 0 0 0 13.4 14.2L14.9 12.5L18.4 14V16.4A1.4 1.4 0 0 1 16.9 17.8A14.5 14.5 0 0 1 5 6.1A1.4 1.4 0 0 1 6.3 4Z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function IconDocument(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 3.5H14L18 7.5V19A1 1 0 0 1 17 20H7A1 1 0 0 1 6 19V4.5A1 1 0 0 1 7 3.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M14 3.5V8H18M8.5 12.5H15.5M8.5 15.8H13.5" />
    </svg>
  );
}

export function IconHandshake(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 11.5L7 8L10.2 10.6A1.4 1.4 0 0 0 12.1 10.5L12.5 10.1A1.4 1.4 0 0 1 14.5 10.2L17 12.6" />
      <path d="M3 11.5V14.8L7.2 19A1.6 1.6 0 0 0 9.4 19L9.8 18.6" />
      <path d="M21 11.5L17 8L14.7 9.9" />
      <path d="M21 11.5V14.8L16.8 19A1.6 1.6 0 0 1 14.6 19L11.8 16.3" />
    </svg>
  );
}

export function IconTrophy(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 4H16V9.5A4 4 0 0 1 8 9.5Z" fill="#E9C46A" fillOpacity="0.3" />
      <path d="M8 5.5H5.5A1 1 0 0 0 4.5 6.5V8A3 3 0 0 0 7.5 11M16 5.5H18.5A1 1 0 0 1 19.5 6.5V8A3 3 0 0 1 16.5 11" />
      <path d="M12 13.5V17M9 20H15M9.5 17H14.5L15.2 20H8.8Z" />
    </svg>
  );
}

export function IconClose(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  );
}

export function IconFlame(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M12.4 3.2C14.7 5.8 14.6 8.3 13 10.4C15.6 10.2 18 12.2 18 15.2C18 18.4 15.4 20.8 12 20.8C8.6 20.8 6 18.4 6 15.1C6 11.5 8.8 9.5 10.4 7C11.3 5.5 11.8 4.4 12.4 3.2Z"
        fill="#E76F51"
        fillOpacity="0.28"
      />
      <path d="M12 17.5C13.2 17.5 14 16.6 14 15.4C14 14.2 13 13.3 12 12.4C11 13.3 10 14.2 10 15.4C10 16.6 10.8 17.5 12 17.5Z" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconSnowflake(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.2" />
      <path d="M12 3V21M4.5 7.5L19.5 16.5M19.5 7.5L4.5 16.5" />
      <path d="M9.5 4.8L12 6.5L14.5 4.8M9.5 19.2L12 17.5L14.5 19.2" />
    </svg>
  );
}

export function IconDownload(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5V14.5M8 11L12 15L16 11" />
      <path d="M4.5 16.5V19A1 1 0 0 0 5.5 20H18.5A1 1 0 0 0 19.5 19V16.5" />
    </svg>
  );
}

export function IconPlus(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5V19M5 12H19" />
    </svg>
  );
}

export function IconEdit(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 20H8.2L18.4 9.8A2 2 0 0 0 18.4 7L17 5.6A2 2 0 0 0 14.2 5.6L4 15.8Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M12.5 6.5L17.5 11.5" />
    </svg>
  );
}

export function IconTrash(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 7H19M9.5 7V5A1 1 0 0 1 10.5 4H13.5A1 1 0 0 1 14.5 5V7" />
      <path d="M6.5 7L7.3 19A1.4 1.4 0 0 0 8.7 20.3H15.3A1.4 1.4 0 0 0 16.7 19L17.5 7" fill="currentColor" fillOpacity="0.14" />
      <path d="M10.3 11V17M13.7 11V17" />
    </svg>
  );
}

export function IconMail(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.4" fill="currentColor" fillOpacity="0.16" />
      <path d="M4.5 7.2L12 12.6L19.5 7.2" />
    </svg>
  );
}

export function IconMapPin(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21S19 14.6 19 9.5A7 7 0 0 0 5 9.5C5 14.6 12 21 12 21Z" fill="currentColor" fillOpacity="0.18" />
      <circle cx="12" cy="9.5" r="2.3" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconSpinner(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" strokeOpacity="0.22" />
      <path d="M12 3.5A8.5 8.5 0 0 1 20.5 12" />
    </svg>
  );
}

export function IconArrowLeft(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.5 12H5" />
      <path d="M10.5 6.5L4.5 12L10.5 17.5" />
    </svg>
  );
}

export function IconGlobe(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.14" />
      <path d="M3.5 12H20.5M12 3.5C14.2 5.8 15.3 8.8 15.3 12S14.2 18.2 12 20.5C9.8 18.2 8.7 15.2 8.7 12S9.8 5.8 12 3.5Z" />
    </svg>
  );
}

export function IconLinkedin(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.4" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 10.5V17M8 7.3V7.4" strokeWidth="2.2" />
      <path d="M11.5 17V13A2.2 2.2 0 0 1 15.9 13V17M11.5 10.5V17" />
    </svg>
  );
}

export function IconInstagram(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="currentColor" fillOpacity="0.16" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.8" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconTwitterX(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 5L19 19M19 5L5 19" />
    </svg>
  );
}

export function IconFacebook(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14.5 21V13.5H17L17.5 10.2H14.5V8.1C14.5 7.1 14.8 6.4 16.2 6.4H17.7V3.5A22 22 0 0 0 15.5 3.4C13.1 3.4 11.5 4.9 11.5 7.5V10.2H8.9V13.5H11.5V21" />
    </svg>
  );
}

export function IconStar(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.7L14.5 8.9L20.1 9.7L16.1 13.7L17.1 19.4L12 16.7L6.9 19.4L7.9 13.7L3.9 9.7L9.5 8.9Z" fill="#E9C46A" fillOpacity="0.3" />
    </svg>
  );
}

export function IconTag(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M11.6 3.5H6A1 1 0 0 0 5 4.5V10.1A1 1 0 0 0 5.3 10.8L14.3 19.8A1 1 0 0 0 15.7 19.8L21.3 14.2A1 1 0 0 0 21.3 12.8L12.3 3.8A1 1 0 0 0 11.6 3.5Z" fill="currentColor" fillOpacity="0.18" />
      <circle cx="8.4" cy="8.4" r="1.2" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconWrench(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path
        d="M15.2 3.8A4.6 4.6 0 0 0 9.4 9.2L4.2 14.4A1.8 1.8 0 0 0 4.2 17L7 19.8A1.8 1.8 0 0 0 9.6 19.8L14.8 14.6A4.6 4.6 0 0 0 20.2 8.8L17.1 11.9L14.6 11.2L13.9 8.7L17 5.6Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <circle cx="7.4" cy="16.6" r="1.1" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconClipboard(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="4.5" width="14" height="16" rx="2.4" fill="currentColor" fillOpacity="0.16" />
      <rect x="8.5" y="3" width="7" height="3.2" rx="1.2" fill="#E9C46A" fillOpacity="0.32" />
      <path d="M8.5 11H15.5M8.5 14.5H15.5M8.5 18H12.5" />
    </svg>
  );
}

export function IconChevronDown(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 9.5L12 15.5L18 9.5" />
    </svg>
  );
}

export function IconChevronUp(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 14.5L12 8.5L18 14.5" />
    </svg>
  );
}

export function IconSend(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20 4L10.5 13.5M20 4L13.5 20L10.5 13.5L4 10.5Z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function IconSave(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 4.5H16L19 7.5V19A0.6 0.6 0 0 1 18.4 19.6H5.6A0.6 0.6 0 0 1 5 19V4.5Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M8 4.5V9H15V4.5M8 19.6V13.5H16V19.6" />
    </svg>
  );
}

export function IconInfo(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.15" />
      <path d="M12 11V16.5" />
      <circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconMessage(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5.5H20V16A1.2 1.2 0 0 1 18.8 17.2H9L5 20.5V17.2H5.2A1.2 1.2 0 0 1 4 16Z" fill="currentColor" fillOpacity="0.16" />
    </svg>
  );
}

export function IconCalendar(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15" rx="2.8" fill="currentColor" fillOpacity="0.16" />
      <path d="M3.5 9.8H20.5M8 3V6.4M16 3V6.4" />
      <rect x="13.5" y="13" width="3.5" height="3.5" rx="0.9" fill="#E76F51" stroke="none" />
    </svg>
  );
}

export function IconChat(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5.5H20V16A1.2 1.2 0 0 1 18.8 17.2H9L5 20.5V17.2H5.2A1.2 1.2 0 0 1 4 16Z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="8.5" cy="11.2" r="1.1" fill="#E9C46A" stroke="none" />
      <circle cx="12" cy="11.2" r="1.1" fill="#E9C46A" stroke="none" />
      <circle cx="15.5" cy="11.2" r="1.1" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconDatabase(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <ellipse cx="12" cy="5.8" rx="7.5" ry="2.8" fill="currentColor" fillOpacity="0.22" />
      <path d="M4.5 5.8V12C4.5 13.5 7.9 14.8 12 14.8S19.5 13.5 19.5 12V5.8" />
      <path d="M4.5 12V18.2C4.5 19.7 7.9 21 12 21S19.5 19.7 19.5 18.2V12" />
    </svg>
  );
}

export function IconCpu(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" fillOpacity="0.18" />
      <rect x="10" y="10" width="4" height="4" rx="0.8" fill="#E9C46A" fillOpacity="0.4" />
      <path d="M9 3.3V7M15 3.3V7M9 17V20.7M15 17V20.7M3.3 9H7M3.3 15H7M17 9H20.7M17 15H20.7" />
    </svg>
  );
}

export function IconBot(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4.5" y="8.5" width="15" height="11.5" rx="3.4" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 5.5V8.5M9.5 17H14.5M2.5 12.5V15.5M21.5 12.5V15.5" />
      <circle cx="12" cy="4.2" r="1.3" fill="#E76F51" stroke="none" />
      <circle cx="9" cy="13.8" r="1.2" fill="#E9C46A" stroke="none" />
      <circle cx="15" cy="13.8" r="1.2" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconServer(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="4.5" width="17" height="6" rx="1.8" fill="currentColor" fillOpacity="0.18" />
      <rect x="3.5" y="13.5" width="17" height="6" rx="1.8" fill="currentColor" fillOpacity="0.12" />
      <circle cx="7" cy="7.5" r="1.1" fill="#2A9D8F" stroke="none" />
      <circle cx="7" cy="16.5" r="1.1" fill="#E9C46A" stroke="none" />
    </svg>
  );
}

export function IconShieldCheck(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.3L19 6V12C19 16.4 16 19.8 12 20.7C8 19.8 5 16.4 5 12V6Z" fill="currentColor" fillOpacity="0.18" />
      <path d="M9 12.2L11.1 14.3L15.3 10" />
    </svg>
  );
}

export function IconWarning(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10.6 3.9L2.9 18A1.4 1.4 0 0 0 4.1 20.1H19.9A1.4 1.4 0 0 0 21.1 18L13.4 3.9A1.4 1.4 0 0 0 10.6 3.9Z" fill="#E76F51" fillOpacity="0.22" />
      <path d="M12 9.3V13.7" />
      <circle cx="12" cy="16.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLandmark(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 9.5L12 4L20.5 9.5Z" fill="#E9C46A" fillOpacity="0.3" />
      <rect x="4.5" y="9.5" width="15" height="10" rx="1" fill="currentColor" fillOpacity="0.16" />
      <path d="M3 19.5H21M8 12.5V16.8M12 12.5V16.8M16 12.5V16.8" />
    </svg>
  );
}

export function IconUserPlus(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9.5" cy="8.2" r="3.2" fill="currentColor" fillOpacity="0.2" />
      <path d="M3.5 19.4C4.2 16.1 6.4 14.4 9.5 14.4S14.8 16.1 15.5 19.4" fill="currentColor" fillOpacity="0.12" />
      <path d="M18 8.5V13.5M15.5 11H20.5" />
    </svg>
  );
}

export function IconSliders(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.5H11.8M16.2 6.5H20M4 12H4.5M8.8 12H20M4 17.5H13.8M18.2 17.5H20" />
      <circle cx="14" cy="6.5" r="2.2" fill="#E9C46A" fillOpacity="0.32" />
      <circle cx="6.6" cy="12" r="2.2" fill="currentColor" fillOpacity="0.24" />
      <circle cx="16" cy="17.5" r="2.2" fill="#E76F51" fillOpacity="0.3" />
    </svg>
  );
}

export function IconDollar(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.5" fill="#E9C46A" fillOpacity="0.22" />
      <path d="M12 6.5V17.5" />
      <path d="M15 9.3C15 8.2 13.7 7.5 12 7.5S9 8.3 9 9.5C9 10.7 10.2 11.1 12 11.5C13.8 11.9 15 12.4 15 13.5C15 14.6 13.7 15.5 12 15.5S9 14.8 9 13.7" />
    </svg>
  );
}

export function IconBook(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 2.8H19.5V21H6.5A2.5 2.5 0 0 1 4 18.5V5.3A2.5 2.5 0 0 1 6.5 2.8Z" fill="currentColor" fillOpacity="0.16" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H19.5M8.5 7.5H15.5M8.5 11H13.5" />
    </svg>
  );
}

export function IconX(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M18 6L6 18M6 6L18 18" />
    </svg>
  );
}

export function IconAlertTriangle(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10.3 3.9L2.2 18A2 2 0 0 0 3.9 21H20.1A2 2 0 0 0 21.8 18L13.7 3.9A2 2 0 0 0 10.3 3.9Z" fill="#E76F51" fillOpacity="0.22" />
      <path d="M12 9.2V13.6" />
      <circle cx="12" cy="17" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconHelp(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.14" />
      <path d="M9.2 9.2A3 3 0 0 1 15 10.2C15 12.2 12 13 12 13.8" />
      <circle cx="12" cy="17.2" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconFilter(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 4.5H21L14.2 12.6V19L9.8 20.8V12.6L3 4.5Z" fill="currentColor" fillOpacity="0.18" />
    </svg>
  );
}

export function IconZap(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M13 2.5L4 13.5H12L11 21.5L20 10.5H12L13 2.5Z" fill="#E9C46A" fillOpacity="0.32" />
    </svg>
  );
}

export function IconCode(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M16 17.5L21.5 12L16 6.5M8 6.5L2.5 12L8 17.5M13.8 5.5L10.2 18.5" />
    </svg>
  );
}

export function IconLayers(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <polygon points="12 3 21 7.8 12 12.6 3 7.8 12 3" fill="#E9C46A" fillOpacity="0.28" />
      <path d="M3 12.8L12 17.6L21 12.8M3 17.2L12 22L21 17.2" />
    </svg>
  );
}

export function IconRefresh(props: AtlasIconProps) {
  return (
    <svg {...base(props)}>
      <path d="M21 4.5V10H15.5M3 19.5V14H8.5" />
      <path d="M4.2 9.5A8.5 8.5 0 0 1 18.2 6.2L21 10M3 14L5.8 17.8A8.5 8.5 0 0 0 19.8 14.5" />
    </svg>
  );
}

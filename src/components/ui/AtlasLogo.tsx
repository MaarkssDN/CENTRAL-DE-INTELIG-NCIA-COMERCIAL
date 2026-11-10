import { Logo } from '../Logo';

export interface AtlasLogoProps {
  className?: string;
  color?: string;
  size?: number;
  iconOnly?: boolean;
}

export function AtlasLogo({ className = 'w-8 h-8', size, iconOnly = true }: AtlasLogoProps) {
  return (
    <Logo
      variant={iconOnly ? 'symbol' : 'default'}
      className={className}
      size={size}
      showText={!iconOnly}
    />
  );
}

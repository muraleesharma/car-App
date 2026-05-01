import Image from 'next/image';

interface SiteLogoProps {
  className?: string;
  priority?: boolean;
}

export function SiteLogo({ className = 'h-10 w-10', priority = false }: SiteLogoProps) {
  return (
    <Image
      src="/brand/hm-car-care-logo.png"
      alt="HM Car Care Logo"
      width={1024}
      height={1024}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}

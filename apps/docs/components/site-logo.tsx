import { brand } from '@/lib/brand';
import type { ImgHTMLAttributes } from 'react';

type LogoMarkProps = ImgHTMLAttributes<HTMLImageElement>;

export function LogoMark({ className, ...props }: LogoMarkProps) {
  return (
    <img
      src="/logo.svg"
      alt=""
      aria-hidden
      className={className ?? 'h-7 w-auto shrink-0'}
      {...props}
    />
  );
}

type BrandWordmarkProps = {
  className?: string;
};

export function BrandWordmark({ className }: BrandWordmarkProps) {
  return (
    <span className={`font-semibold tracking-tight lowercase ${className ?? ''}`}>
      <span className="text-brand-red">zb</span>
      <span className="text-fd-foreground">search</span>
    </span>
  );
}

type SiteLogoProps = {
  showTagline?: boolean;
  className?: string;
};

export function SiteLogo({ showTagline = false, className }: SiteLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ''}`}>
      <LogoMark className="h-6 w-auto shrink-0" />
      <span className="flex min-w-0 flex-col leading-tight">
        <BrandWordmark />
        {showTagline ? (
          <span className="text-[10px] font-normal text-fd-muted-foreground">
            {brand.tagline}
          </span>
        ) : null}
      </span>
    </span>
  );
}

export function BrandMotto({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="font-mono text-fd-muted-foreground">{brand.essence} </span>
      <span className="font-mono text-brand-red">{brand.motto}</span>
    </span>
  );
}

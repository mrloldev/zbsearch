import { BrandWordmark, LogoMark } from '@/components/site-logo';
import { brand } from '@/lib/brand';

export function HeroBrandLockup() {
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
      <LogoMark className="h-16 w-auto sm:h-20" />
      <div className="text-center sm:text-left">
        <p className="text-4xl font-bold tracking-tight sm:text-5xl">
          <BrandWordmark />
        </p>
        <p className="mt-1 font-mono text-sm tracking-wide text-fd-muted-foreground lowercase">
          {brand.tagline}
        </p>
        <p className="mt-1 font-mono text-sm text-brand-red">{brand.motto}</p>
      </div>
    </div>
  );
}

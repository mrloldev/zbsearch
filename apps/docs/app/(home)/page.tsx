import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ServerCodeBlock } from 'fumadocs-ui/components/codeblock.rsc';
import { BenchmarkTabs } from '@/components/benchmark-tabs';
import { FeatureBento } from '@/components/feature-bento';
import { HeroBrandLockup } from '@/components/hero-brand-lockup';
import { HeroParticleField } from '@/components/hero-particle-field';
import { CloudflareIcon } from '@/components/icons/cloudflare';
import { ArrowRight } from 'lucide-react';

function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: ReactNode;
}) {
  return (
    <div className="mb-10 text-center">
      <p className="font-mono text-[11px] tracking-[0.18em] text-brand-red lowercase">{kicker}</p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {subtitle ? <p className="mt-2 text-fd-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}

const exampleCode = `import { create, insert, search } from 'zbsearch'

const db = create({
  schema: {
    title: 'string',
    embedding: 'vector[384]',
  },
})

await insert(db, {
  title: 'Noise cancelling headphones',
  embedding: [0.8271, 0.9274, 0.8371, 0,1723, 0.5291, ...],
})

const results = search(db, {
  term: 'best headphones',
  mode: 'hybrid',
})
`;

export default async function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden">
      <section className="relative overflow-hidden pb-10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[min(52vh,460px)]"
        >
          <HeroParticleField />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-14 pb-48 text-center">
          <div className="hero-rise" style={{ '--rise': 0 } as CSSProperties}>
            <HeroBrandLockup />
          </div>

          <h2
            className="hero-rise mt-10 max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            style={{ '--rise': 1 } as CSSProperties}
          >
            Search without
            <span className="block text-brand-red">the bullshit.</span>
          </h2>

          <p
            className="hero-rise mt-6 font-mono text-sm tracking-wide text-fd-muted-foreground sm:text-base"
            style={{ '--rise': 2 } as CSSProperties}
          >
            full-text · vector · hybrid · &lt;2kb
          </p>

          <div
            className="hero-rise mt-10 flex flex-wrap items-center justify-center gap-3"
            style={{ '--rise': 3 } as CSSProperties}
          >
            <Link
              href="/docs/zbsearch"
              className="inline-flex items-center gap-2 rounded-full bg-fd-primary px-6 py-3 text-sm font-semibold text-fd-primary-foreground shadow-lg shadow-fd-primary/20 transition-transform duration-150 ease-snap active:scale-[0.97]"
            >
              Get Started
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/docs/cloudflare"
              className="inline-flex items-center gap-2 rounded-full border border-[#F6821F] bg-fd-card/50 px-6 py-3 text-sm font-semibold backdrop-blur-sm transition-[transform,border-color,background-color] duration-150 ease-snap hover:border-[#e86f0f] hover:bg-[#F6821F]/10 active:scale-[0.97]"
            >
              <CloudflareIcon className="size-4" />
              Deploy to Cloudflare
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 pt-8 pb-20">
        <div aria-hidden className="section-grid pointer-events-none absolute inset-0" />
        <div className="relative">
          <BenchmarkTabs />
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <SectionHeader
          kicker="quickstart"
          title="Three functions. That's the API."
          subtitle={
            <>
              <code className="rounded bg-fd-muted px-1.5 py-0.5 font-mono text-sm">
                npm i zbsearch
              </code>{' '}
              and you're searching.
            </>
          }
        />
        <div className="overflow-hidden rounded-2xl border bg-fd-card/50 shadow-sm backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b bg-fd-muted/30 px-4 py-3">
            <span className="size-2.5 rounded-full bg-red-500/80" />
            <span className="size-2.5 rounded-full bg-yellow-500/80" />
            <span className="size-2.5 rounded-full bg-green-500/80" />
            <span className="ml-2 font-mono text-xs text-fd-muted-foreground">app.ts</span>
          </div>
          <div className="[&_figure]:m-0 [&_figure]:rounded-none [&_figure]:border-0 [&_pre]:my-0 [&_pre]:rounded-none [&_pre]:border-0 [&_pre]:bg-transparent">
            <ServerCodeBlock
              lang="ts"
              code={exampleCode}
              codeblock={{ className: 'bg-transparent shadow-none' }}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <SectionHeader
          kicker="features"
          title="Everything you need to search"
          subtitle="The same Orama API you know - faster internals, no vendor lock-in."
        />

        <FeatureBento />
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-3xl border bg-fd-card/40 px-6 py-16 text-center backdrop-blur-sm">
          <div aria-hidden className="section-grid pointer-events-none absolute inset-0" />
          <div className="relative">
            <p className="font-mono text-sm text-fd-muted-foreground">
              fast. minimal. open source.{' '}
              <span className="text-brand-red">0 bullshit.</span>
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              Start searching in seconds.
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/docs/zbsearch"
                className="inline-flex items-center gap-2 rounded-full bg-fd-primary px-6 py-3 text-sm font-semibold text-fd-primary-foreground shadow-lg shadow-fd-primary/20 transition-transform duration-150 ease-snap active:scale-[0.97]"
              >
                Get Started
                <ArrowRight className="size-4" />
              </Link>
              <code className="rounded-full border bg-fd-muted/40 px-5 py-3 font-mono text-sm text-fd-muted-foreground">
                npm i zbsearch
              </code>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

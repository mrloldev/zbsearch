'use client';

import Link from 'next/link';
import { ArrowUpRight, Pin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

function BentoCard({
  href,
  title,
  description,
  visual,
  className,
}: {
  href: string;
  title: string;
  description: string;
  visual: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-bento
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-fd-card/30 backdrop-blur-sm transition-[border-color,background-color,box-shadow] duration-200 ease-snap hover:border-fd-primary/25 hover:bg-fd-card/60 hover:shadow-md ${className ?? ''}`}
    >
      <div className="pointer-events-none flex min-h-36 flex-1 items-center justify-center overflow-hidden border-b border-fd-border/60 bg-fd-muted/20 p-6">
        {visual}
      </div>
      <div className="p-5">
        <h3 className="flex items-center gap-1.5 font-semibold">
          {title}
          <ArrowUpRight className="size-3.5 text-fd-muted-foreground opacity-0 transition-opacity duration-150 ease-snap group-hover:opacity-100" />
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-fd-muted-foreground">{description}</p>
      </div>
    </Link>
  );
}

/* ---------- card visuals (pure markup, no runtime logic) ---------- */

function FullTextVisual() {
  return (
    <div className="w-full max-w-72 font-mono text-xs">
      <div className="flex items-center gap-2 rounded-lg border bg-fd-background/80 px-3 py-2">
        <span className="text-fd-muted-foreground">›</span>
        <span>
          hedphones
          <span className="text-brand-red"> → headphones</span>
        </span>
      </div>
      <div className="mt-2 space-y-1.5">
        {[
          { text: 'Noise cancelling headphones', score: '0.98' },
          { text: 'Wireless headphones stand', score: '0.71' },
        ].map(({ text, score }) => (
          <div
            key={text}
            className="flex items-center justify-between rounded-lg border border-fd-border/60 px-3 py-1.5 text-fd-muted-foreground"
          >
            <span className="truncate">{text}</span>
            <span className="ml-3 shrink-0 text-brand-red">{score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VectorVisual() {
  const points = [
    [22, 30], [34, 18], [48, 40], [62, 24], [76, 36],
    [28, 58], [44, 66], [70, 58], [84, 66], [16, 72],
  ];
  return (
    <svg viewBox="0 0 100 84" className="h-32 w-auto" aria-hidden>
      {points.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2" className="fill-fd-muted-foreground/50" />
      ))}
      <circle cx="52" cy="46" r="10" className="fill-none stroke-brand-red/30" strokeWidth="1" />
      <circle cx="52" cy="46" r="18" className="fill-none stroke-brand-red/15" strokeWidth="1" />
      <circle cx="52" cy="46" r="2.6" className="fill-brand-red" />
      <line x1="52" y1="46" x2="48" y2="40" className="stroke-brand-red/60" strokeWidth="0.8" />
      <line x1="52" y1="46" x2="62" y2="24" className="stroke-brand-red/35" strokeWidth="0.8" />
      <line x1="52" y1="46" x2="44" y2="66" className="stroke-brand-red/35" strokeWidth="0.8" />
    </svg>
  );
}

function HybridVisual() {
  return (
    <div className="flex flex-col items-center gap-2 font-mono text-xs">
      <div className="flex gap-2">
        <span className="rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground">
          keyword
        </span>
        <span className="rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground">
          semantic
        </span>
      </div>
      <span className="text-fd-muted-foreground">↓</span>
      <span className="rounded-full border border-brand-red/40 bg-brand-red/10 px-4 py-1 font-semibold text-brand-red">
        one query
      </span>
    </div>
  );
}

function FacetsVisual() {
  const facets = [
    { name: 'electronics', count: 128, width: '100%' },
    { name: 'audio', count: 64, width: '52%' },
    { name: 'accessories', count: 23, width: '24%' },
  ];
  return (
    <div className="w-full max-w-56 space-y-2 font-mono text-xs">
      {facets.map(({ name, count, width }) => (
        <div key={name} className="flex items-center gap-2">
          <span className="w-24 shrink-0 truncate text-fd-muted-foreground">{name}</span>
          <div className="h-2 rounded-full bg-brand-red/60" style={{ width }} />
          <span className="text-fd-muted-foreground">{count}</span>
        </div>
      ))}
    </div>
  );
}

function GeoVisual() {
  return (
    <svg viewBox="0 0 100 84" className="h-32 w-auto" aria-hidden>
      <path
        d="M8 60 Q24 46 38 54 T68 44 T96 52"
        className="fill-none stroke-fd-muted-foreground/25"
        strokeWidth="1"
      />
      <path
        d="M4 30 Q22 24 40 30 T74 24 T98 30"
        className="fill-none stroke-fd-muted-foreground/25"
        strokeWidth="1"
      />
      <circle cx="50" cy="42" r="22" className="fill-brand-red/8 stroke-brand-red/40" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="50" cy="42" r="2.6" className="fill-brand-red" />
      <circle cx="60" cy="34" r="1.8" className="fill-fd-muted-foreground/60" />
      <circle cx="42" cy="52" r="1.8" className="fill-fd-muted-foreground/60" />
      <circle cx="82" cy="60" r="1.8" className="fill-fd-muted-foreground/30" />
      <circle cx="16" cy="20" r="1.8" className="fill-fd-muted-foreground/30" />
    </svg>
  );
}

function FiltersVisual() {
  const chips = [
    { text: "brand = 'sony'", highlight: true },
    { text: 'price < 200', highlight: false },
    { text: 'inStock = true', highlight: false },
    { text: 'rating ≥ 4', highlight: false },
  ];
  return (
    <div className="flex max-w-56 flex-wrap justify-center gap-2 font-mono text-xs">
      {chips.map(({ text, highlight }) => (
        <span
          key={text}
          className={
            highlight
              ? 'rounded-full border border-brand-red/40 bg-brand-red/10 px-3 py-1 text-brand-red'
              : 'rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground'
          }
        >
          {text}
        </span>
      ))}
    </div>
  );
}

function PinningVisual() {
  return (
    <div className="w-full max-w-56 space-y-1.5 font-mono text-xs">
      <div className="flex items-center gap-2 rounded-lg border border-brand-red/40 bg-brand-red/10 px-3 py-1.5 text-brand-red">
        <Pin className="size-3 shrink-0" />
        <span className="truncate">Flagship headphones</span>
      </div>
      {['Wireless earbuds', 'Speaker stand'].map((text) => (
        <div
          key={text}
          className="rounded-lg border border-fd-border/60 px-3 py-1.5 text-fd-muted-foreground"
        >
          {text}
        </div>
      ))}
    </div>
  );
}

function BoostingVisual() {
  const fields = [
    { name: 'title', weight: '×3', width: '100%' },
    { name: 'description', weight: '×1.5', width: '50%' },
    { name: 'tags', weight: '×1', width: '33%' },
  ];
  return (
    <div className="w-full max-w-56 space-y-2 font-mono text-xs">
      {fields.map(({ name, weight, width }) => (
        <div key={name} className="flex items-center gap-2">
          <span className="w-20 shrink-0 truncate text-fd-muted-foreground">{name}</span>
          <div className="h-2 rounded-full bg-brand-red/60" style={{ width }} />
          <span className="text-brand-red">{weight}</span>
        </div>
      ))}
    </div>
  );
}

function TypoVisual() {
  return (
    <div className="text-center font-mono">
      <p className="text-lg">
        <s className="text-fd-muted-foreground">serch</s>
        <span className="text-fd-muted-foreground"> → </span>
        <span className="font-semibold text-brand-red">search</span>
      </p>
      <p className="mt-2 text-xs text-fd-muted-foreground">levenshtein distance: 1</p>
    </div>
  );
}

function Bm25Visual() {
  return (
    <div className="text-center font-mono">
      <p className="text-sm">
        score(q, d) = <span className="text-brand-red">IDF(q)</span>
        <span className="text-fd-muted-foreground"> · </span>
        TF(q, d)
      </p>
      <div className="mt-3 flex justify-center gap-2 text-xs">
        <span className="rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground">
          k1 = 1.2
        </span>
        <span className="rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground">
          b = 0.75
        </span>
      </div>
    </div>
  );
}

function LanguagesVisual() {
  const words = ['search', 'suche', 'búsqueda', '検索', 'поиск', 'ricerca', '搜索', 'recherche'];
  return (
    <div className="flex max-w-60 flex-wrap justify-center gap-2 font-mono text-xs">
      {words.map((word, index) => (
        <span
          key={word}
          className={
            index === 0
              ? 'rounded-full border border-brand-red/40 bg-brand-red/10 px-3 py-1 text-brand-red'
              : 'rounded-full border border-fd-border px-3 py-1 text-fd-muted-foreground'
          }
        >
          {word}
        </span>
      ))}
    </div>
  );
}

function PluginsVisual() {
  const hooks = ['beforeInsert', 'afterInsert', 'beforeSearch', 'afterSearch'];
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
      {hooks.map((hook, index) => (
        <span key={hook} className="flex items-center gap-2">
          <span
            className={
              hook === 'beforeSearch'
                ? 'rounded-lg border border-brand-red/40 bg-brand-red/10 px-3 py-1.5 text-brand-red'
                : 'rounded-lg border border-fd-border px-3 py-1.5 text-fd-muted-foreground'
            }
          >
            {hook}
          </span>
          {index < hooks.length - 1 ? <span className="text-fd-muted-foreground">→</span> : null}
        </span>
      ))}
    </div>
  );
}

export function FeatureBento() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = Array.from(grid.querySelectorAll('[data-bento]'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-inview', '');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    );

    cards.forEach((card, index) => {
      (card as HTMLElement).style.setProperty('--i', String(index % 3));
      card.setAttribute('data-reveal', '');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={gridRef} className="grid gap-4 lg:grid-cols-6">
      <BentoCard
        href="/docs/zbsearch/search"
        title="Full-Text Search"
        description="Typo-tolerant BM25 with stemming in 30+ languages."
        visual={<FullTextVisual />}
        className="lg:col-span-3"
      />
      <BentoCard
        href="/docs/zbsearch/search/vector-search"
        title="Vector Search"
        description="Fast similarity search with optional IVF indexing."
        visual={<VectorVisual />}
        className="lg:col-span-3"
      />
      <BentoCard
        href="/docs/zbsearch/search/hybrid-search"
        title="Hybrid Search"
        description="Keyword and semantic relevance in one query."
        visual={<HybridVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search/facets"
        title="Facets"
        description="Aggregate counts across categories at search time."
        visual={<FacetsVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search/geosearch"
        title="Geosearch"
        description="Radius, polygon, and sorted geo queries on BKD trees."
        visual={<GeoVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search/filters"
        title="Search Filters"
        description="Filter by numbers, enums, booleans, and nested fields."
        visual={<FiltersVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search#typo-tolerance"
        title="Typo Tolerance"
        description="Forgiving matching powered by Levenshtein distance."
        visual={<TypoVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search/fields-boosting"
        title="Fields Boosting"
        description="Weight schema properties to shape ranking."
        visual={<BoostingVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/results-pinning"
        title="Results Pinning"
        description="Merchandising rules to boost or pin specific results."
        visual={<PinningVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/search/bm25"
        title="BM25"
        description="Industry-standard ranking out of the box."
        visual={<Bm25Visual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/supported-languages"
        title="30+ Languages"
        description="Tokenization and stemming for global text search."
        visual={<LanguagesVisual />}
        className="lg:col-span-2"
      />
      <BentoCard
        href="/docs/zbsearch/plugins"
        title="Plugin System"
        description="Extend indexing, search, and persistence with hooks."
        visual={<PluginsVisual />}
        className="lg:col-span-6"
      />
    </div>
  );
}

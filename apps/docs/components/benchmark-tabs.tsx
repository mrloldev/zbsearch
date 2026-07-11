'use client';

import Link from 'next/link';
import { useState } from 'react';

type Bar = {
  name: string;
  tag: string;
  value: number;
  highlight?: boolean;
};

type Benchmark = {
  id: string;
  label: string;
  multiplier: string;
  headline: string;
  detail: string;
  bars: Bar[];
};

const benchmarks: Benchmark[] = [
  {
    id: 'geosearch',
    label: 'geosearch',
    multiplier: '85x',
    headline: 'faster geosearch',
    detail: '500m radius queries on BKD trees',
    bars: [
      { name: 'zbsearch', tag: 'bkd', value: 308_894, highlight: true },
      { name: 'orama', tag: 'js core', value: 3_649 },
    ],
  },
  {
    id: 'vector',
    label: 'vector',
    multiplier: '6.7x',
    headline: 'faster vector search',
    detail: '384-dim similarity with the IVF index',
    bars: [
      { name: 'zbsearch', tag: 'ivf', value: 30_530, highlight: true },
      { name: 'orama', tag: 'flat', value: 4_532 },
    ],
  },
  {
    id: 'full-text',
    label: 'full-text',
    multiplier: '2.4x',
    headline: 'faster full-text',
    detail: 'long text with complex filters',
    bars: [
      { name: 'zbsearch', tag: 'postings', value: 12_415, highlight: true },
      { name: 'orama', tag: 'radix', value: 5_252 },
    ],
  },
];

function formatOps(value: number) {
  return `${value.toLocaleString('en-US')} ops/s`;
}

export function BenchmarkTabs() {
  const [activeId, setActiveId] = useState(benchmarks[0].id);
  const active = benchmarks.find((benchmark) => benchmark.id === activeId) ?? benchmarks[0];
  const max = Math.max(...active.bars.map((bar) => bar.value));

  return (
    <div>
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] tracking-[0.18em] text-brand-red lowercase">
            benchmarks
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            Same API. Different engine.
          </h2>
          <p className="mt-2 text-fd-muted-foreground">
            Head-to-head against Orama on identical workloads.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Benchmarks"
          className="flex gap-1 rounded-full border bg-fd-card/40 p-1 backdrop-blur-sm"
        >
          {benchmarks.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={id === activeId}
              onClick={() => setActiveId(id)}
              className={`rounded-full px-5 py-2 font-mono text-sm transition-[background-color,color] duration-150 ease-snap active:scale-[0.97] ${
                id === activeId
                  ? 'bg-fd-primary font-semibold text-fd-primary-foreground'
                  : 'text-fd-muted-foreground hover:text-fd-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        key={active.id}
        className="bench-panel grid items-center gap-10 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16"
      >
        <div className="text-center lg:text-left">
          <p className="text-7xl font-bold tracking-tight text-brand-red sm:text-8xl">
            {active.multiplier}
          </p>
          <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
            {active.headline}
          </p>
          <p className="mt-1.5 font-mono text-sm text-fd-muted-foreground lowercase">
            {active.detail}
          </p>
        </div>

        <div className="flex flex-col gap-5">
          {active.bars.map((bar) => {
            const widthPct = Math.max((bar.value / max) * 100, 4);
            const labelInside = bar.highlight && widthPct > 55;
            return (
              <div key={bar.name}>
                <p className="mb-2 font-mono text-sm">
                  <span
                    className={
                      bar.highlight
                        ? 'font-semibold text-fd-foreground'
                        : 'text-fd-muted-foreground'
                    }
                  >
                    {bar.name}
                  </span>{' '}
                  <span className="text-xs text-fd-muted-foreground">{bar.tag}</span>
                </p>
                <div className="flex items-center gap-4">
                  <div
                    className={`bench-bar h-10 shrink-0 rounded-full ${
                      bar.highlight
                        ? 'bg-gradient-to-r from-brand-red/75 to-brand-red'
                        : 'bg-fd-muted'
                    }`}
                    style={{ width: `${widthPct}%` }}
                  >
                    {labelInside ? (
                      <p className="flex h-full items-center justify-end pr-5 font-mono text-sm font-semibold text-brand-off-white">
                        {formatOps(bar.value)}
                      </p>
                    ) : null}
                  </div>
                  {!labelInside ? (
                    <p className="whitespace-nowrap font-mono text-sm text-fd-muted-foreground">
                      {formatOps(bar.value)}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}

          <p className="text-xs text-fd-muted-foreground">
            Operations/second, Orama 3.1.18 vs ZBSearch 3.3.0 —{' '}
            <Link
              href="/docs/zbsearch/vs-orama"
              className="underline underline-offset-2 hover:text-fd-foreground"
            >
              full benchmarks
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

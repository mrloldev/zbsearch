import type { ReactNode, SVGProps } from 'react';

function icon(svg: ReactNode) {
  return function Icon(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        {...props}
      >
        {svg}
      </svg>
    );
  };
}

export const FullTextSearchIcon = icon(
  <>
    <path d="M7 3.5h8l3 3V20.5H7z" />
    <path d="M15 3.5v3h3" />
    <path d="M9.5 10.5h5M9.5 13.5h4M9.5 16.5h5" />
    <circle cx="17.25" cy="17.25" r="3.25" />
    <path d="m19.4 19.4 2.1 2.1" />
  </>,
);

export const VectorSearchIcon = icon(
  <>
    <path d="M4.5 18.5 12 5.5l7.5 13" />
    <circle cx="12" cy="5.5" r="2" fill="currentColor" stroke="none" />
    <circle cx="4.5" cy="18.5" r="2" fill="currentColor" stroke="none" />
    <circle cx="19.5" cy="18.5" r="2" fill="currentColor" stroke="none" />
    <circle cx="12" cy="13" r="1.5" fill="currentColor" stroke="none" />
    <path d="M12 7.5v4M7.75 16.25 10.25 13.5M16.25 16.25 13.75 13.5" />
    <path d="M3 20.5h18" opacity="0.35" />
  </>,
);

export const HybridSearchIcon = icon(
  <>
    <path d="M3.5 7.5h6M3.5 11h5M3.5 14.5h6" />
    <circle cx="17" cy="8" r="1.75" fill="currentColor" stroke="none" />
    <circle cx="20.25" cy="13" r="1.75" fill="currentColor" stroke="none" />
    <circle cx="15" cy="16.25" r="1.75" fill="currentColor" stroke="none" />
    <path d="M17 8 20.25 13M20.25 13 15 16.25M15 16.25 17 8" />
    <path d="M10.5 12h1.75" />
    <circle cx="11.375" cy="12" r="2.25" />
    <path d="M12.75 10.75 14.25 12l-1.5 1.5" />
  </>,
);

export const FacetsIcon = icon(
  <>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.25" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.25" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.25" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.25" />
    <path d="M7.25 7.25h0M16.75 7.25h0M7.25 16.75h0M16.75 16.75h0" strokeWidth="3" />
    <path d="M10.5 7.25h3M7.25 10.5v3M16.75 10.5v3M10.5 16.75h3" opacity="0.45" />
  </>,
);

export const Bm25Icon = icon(
  <>
    <path d="M6 4.5h9l2.5 2.5V19.5H6z" />
    <path d="M15 4.5v2.5h2.5" />
    <path d="M5 19.5h14" />
    <path d="M8.5 16V12M12 16V9M15.5 16v-4" />
    <path d="M8.5 9.5h7" />
    <path d="M9.75 6.75h4.5" />
  </>,
);

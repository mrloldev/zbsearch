'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

function shouldHandleClick(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
  if (
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0 ||
    anchor.target === '_blank' ||
    anchor.hasAttribute('download')
  ) {
    return false;
  }

  const href = anchor.getAttribute('href');
  if (!href?.startsWith('/')) return false;

  const url = new URL(href, window.location.origin);
  if (url.origin !== window.location.origin) return false;

  return url.pathname !== window.location.pathname || url.search !== window.location.search;
}

export function ViewTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (!('startViewTransition' in document)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onClick = (event: MouseEvent) => {
      const anchor = event.target instanceof Element ? event.target.closest('a') : null;
      if (!anchor || !shouldHandleClick(event, anchor)) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      event.preventDefault();
      const destination = href + (anchor.hash ?? '');

      document.startViewTransition(() => {
        router.push(destination);
      });
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  return children;
}

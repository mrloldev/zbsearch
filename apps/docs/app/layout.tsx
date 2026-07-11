import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import type { Metadata } from 'next';
import { DocsSearchDialog } from '@/components/search-dialog';
import { ViewTransitionProvider } from '@/components/view-transition-provider';
import { brand } from '@/lib/brand';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://zbsearch.dev'),
  title: {
    default: brand.name,
    template: `%s | ${brand.name}`,
  },
  description:
    'A vector search framework. Full-text, vector, and hybrid search in your browser, server, or edge.',
  icons: {
    icon: '/logo.svg',
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col font-sans">
        <RootProvider
          search={{
            SearchDialog: DocsSearchDialog,
            options: {
              api: '/api/search',
            },
          }}
        >
          <ViewTransitionProvider>{children}</ViewTransitionProvider>
        </RootProvider>
      </body>
    </html>
  );
}

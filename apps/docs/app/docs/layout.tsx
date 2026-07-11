import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { SidebarSeparator } from './layout.client';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      containerProps={{
        style: {
          gridTemplate: `"sidebar header toc"
"sidebar toc-popover toc"
"sidebar main toc" 1fr / var(--fd-sidebar-col) minmax(0, 1fr) var(--fd-toc-width)`,
        },
      }}
      sidebar={{
        defaultOpenLevel: 0,
        collapsible: true,
        className: '!items-stretch',
        components: {
          Separator: SidebarSeparator,
        },
      }}
      {...baseOptions()}
    >
      {children}
    </DocsLayout>
  );
}

'use client';

import type { FC } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import * as Base from 'fumadocs-ui/components/sidebar/base';
import { cn } from '@/lib/cn';

export const SidebarSeparator: FC<{ item: PageTree.Separator }> = ({ item }) => {
  return (
    <Base.SidebarSeparator
      className={cn(
        'mt-5 mb-1.5 px-2 first:mt-2 text-[0.6875rem] font-semibold uppercase tracking-wider text-fd-muted-foreground/60',
      )}
    >
      {item.icon}
      {item.name}
    </Base.SidebarSeparator>
  );
};

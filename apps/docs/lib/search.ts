import { basename, extname } from 'node:path';
import { findPath } from 'fumadocs-core/page-tree';
import { createContentHighlighter } from 'fumadocs-core/search';
import type { Page } from 'fumadocs-core/source';
import { create, insertMultiple, search } from 'zbsearch';

import { source } from './source';

type StructuredData = {
  headings: { id: string; content: string }[];
  contents: { heading?: string; content: string }[];
};

type PageIndex = {
  title: string;
  description?: string;
  url: string;
  id: string;
  breadcrumbs?: string[];
  structuredData: StructuredData;
};

type SearchDocument = {
  id: string;
  page_id: string;
  type: string;
  content: string;
  breadcrumbs: string[];
  url: string;
};

export type SearchItem = {
  type: string;
  content: string;
  breadcrumbs?: string[];
  id: string;
  url: string;
};

const schema = {
  id: 'string',
  page_id: 'string',
  type: 'string',
  content: 'string',
  breadcrumbs: 'string[]',
  url: 'string',
} as const;

let dbPromise: ReturnType<typeof createSearchDatabase> | null = null;

function getSearchDatabase() {
  dbPromise ??= createSearchDatabase();
  return dbPromise;
}

async function createSearchDatabase() {
  const indexes = await Promise.all(
    source.getPages().map(async (page) => {
      const index = await buildPageIndex(page);
      return {
        ...index,
        breadcrumbs: index.breadcrumbs ?? buildBreadcrumbs(page),
      };
    }),
  );

  const db = create({
    schema,
    language: 'english',
  });

  insertMultiple(db, buildSearchDocuments(indexes));
  return db;
}

async function buildPageIndex(page: Page): Promise<PageIndex> {
  let structuredData: StructuredData | undefined;

  if (page.data.structuredData) {
    structuredData =
      typeof page.data.structuredData === 'function'
        ? await page.data.structuredData()
        : page.data.structuredData;
  } else if ('load' in page.data && typeof page.data.load === 'function') {
    structuredData = (await page.data.load()).structuredData;
  }

  if (!structuredData) {
    throw new Error(`Cannot find structured data for page: ${page.url}`);
  }

  return {
    title: page.data.title ?? basename(page.path, extname(page.path)),
    description: page.data.description,
    url: page.url,
    id: page.url,
    structuredData,
  };
}

function buildBreadcrumbs(page: Page): string[] | undefined {
  const pageTree = source.getPageTree(page.locale);
  const path = findPath(
    pageTree.children,
    (node) => node.type === 'page' && node.url === page.url,
  );

  if (!path) return;

  const breadcrumbs: string[] = [];
  path.pop();

  if (isBreadcrumbItem(pageTree.name)) {
    breadcrumbs.push(pageTree.name);
  }

  for (const segment of path) {
    if (!isBreadcrumbItem(segment.name)) continue;
    breadcrumbs.push(segment.name);
  }

  return breadcrumbs;
}

function isBreadcrumbItem(item: unknown): item is string {
  return typeof item === 'string' && item.length > 0;
}

function buildSearchDocuments(indexes: PageIndex[]): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const page of indexes) {
    const data = page.structuredData;
    let partId = 0;
    const nextId = () => `${page.id}-${partId++}`;

    docs.push({
      id: page.id,
      page_id: page.id,
      type: 'page',
      content: page.title,
      breadcrumbs: page.breadcrumbs ?? [],
      url: page.url,
    });

    if (page.description) {
      docs.push({
        id: nextId(),
        page_id: page.id,
        type: 'text',
        content: page.description,
        breadcrumbs: page.breadcrumbs ?? [],
        url: page.url,
      });
    }

    for (const heading of data.headings) {
      docs.push({
        id: nextId(),
        page_id: page.id,
        type: 'heading',
        content: heading.content,
        breadcrumbs: page.breadcrumbs ?? [],
        url: `${page.url}#${heading.id}`,
      });
    }

    for (const content of data.contents) {
      docs.push({
        id: nextId(),
        page_id: page.id,
        type: 'text',
        content: content.content,
        breadcrumbs: page.breadcrumbs ?? [],
        url: content.heading ? `${page.url}#${content.heading}` : page.url,
      });
    }
  }

  return docs;
}

export async function searchDocs(
  query: string,
  options: { limit?: number } = {},
): Promise<SearchItem[]> {
  const db = await getSearchDatabase();
  const highlighter = createContentHighlighter(query);
  const limit = options.limit ?? 60;

  const result = search(db, {
    term: query,
    tolerance: 1,
    limit,
    properties: ['content'],
    groupBy: {
      properties: ['page_id'],
      maxResult: 8,
    },
  });

  const list: SearchItem[] = [];

  for (const group of result.groups ?? []) {
    const pageId = String(group.values[0]);
    const pageDoc = group.result.find((doc: SearchDocument) => doc.type === 'page');

    if (pageDoc) {
      list.push({
        id: pageId,
        type: 'page',
        content: highlighter.highlightMarkdown(pageDoc.content),
        breadcrumbs: pageDoc.breadcrumbs,
        url: pageDoc.url,
      });
    }

    for (const hit of group.result) {
      if (hit.type === 'page') continue;

      list.push({
        id: hit.id,
        type: hit.type,
        content: highlighter.highlightMarkdown(hit.content),
        breadcrumbs: hit.breadcrumbs,
        url: hit.url,
      });
    }
  }

  return list.length > limit ? list.slice(0, limit) : list;
}

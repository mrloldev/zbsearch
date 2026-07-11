import { searchDocs } from '@/lib/search';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get('query');

  if (!query) {
    return Response.json([]);
  }

  const limitParam = url.searchParams.get('limit');
  const limit = limitParam ? Number(limitParam) : undefined;

  const results = await searchDocs(query, {
    limit: Number.isInteger(limit) ? limit : undefined,
  });

  return Response.json(results);
}

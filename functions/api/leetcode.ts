// Cloudflare Pages Function: GET /api/leetcode
// Fetches public LeetCode stats server-side (LeetCode has no CORS) and caches
// them at the edge for 10 minutes, so visitors never hit LeetCode directly.
import { fetchLeetCodeStats } from '../../src/lib/leetcode-source';

interface Context {
  request: Request;
  waitUntil: (promise: Promise<unknown>) => void;
}

const TTL_SECONDS = 600;

export const onRequestGet = async ({ request, waitUntil }: Context): Promise<Response> => {
  const cache = (caches as unknown as { default: Cache }).default;
  const cacheKey = new Request(new URL('/api/leetcode', request.url).toString(), { method: 'GET' });

  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const stats = await fetchLeetCodeStats();
    const response = new Response(JSON.stringify(stats), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': `public, max-age=${TTL_SECONDS}`,
      },
    });
    waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 502,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
};

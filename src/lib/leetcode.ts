// Browser side: reads LeetCode stats from our own /api/leetcode endpoint
// (see leetcode-source.ts) and keeps a 10-minute copy in localStorage.
import type { LeetCodeStats } from './leetcode-source';

export type { LeetCodeStats };
export { LEETCODE_PROFILE_URL } from './leetcode-source';

const CACHE_KEY = 'leetcode-stats-v1';
const CACHE_MS = 10 * 60 * 1000;

export function readCachedLeetCode(): LeetCodeStats | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as LeetCodeStats) : null;
  } catch {
    return null;
  }
}

export const isLeetCodeFresh = (s: LeetCodeStats | null) => !!s && Date.now() - s.fetchedAt < CACHE_MS;

export async function loadLeetCode(signal?: AbortSignal): Promise<LeetCodeStats> {
  const res = await fetch('/api/leetcode', { signal });
  if (!res.ok) throw new Error(`stats ${res.status}`);
  const stats = (await res.json()) as LeetCodeStats;
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(stats));
  } catch {
    /* ignore */
  }
  return stats;
}

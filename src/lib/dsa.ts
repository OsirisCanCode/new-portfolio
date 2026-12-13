// Reads the DSA-in-Cpp repository live from GitHub and turns its folders into
// progress data. Layout it expects:  <Topic>/<Problem>/*.cpp (+ README.md).
// A problem counts as solved once its folder holds at least one .cpp file;
// files directly inside a topic folder (e.g. an empty main.cpp) are ignored.

export const DSA_OWNER = 'ronitmexson2924';
export const DSA_REPO = 'DSA-in-Cpp';
export const DSA_REPO_URL = `https://github.com/${DSA_OWNER}/${DSA_REPO}`;

const IGNORED_TOPICS = new Set(['sheet']);

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface DsaSolution {
  label: string;
  url: string;
}

export interface DsaProblem {
  slug: string;
  title: string;
  difficulty: Difficulty | null;
  problemUrl: string | null; // LeetCode or similar, from the problem README
  problemLabel: string | null; // e.g. "LeetCode #88"
  codeUrl: string;
  solutions: DsaSolution[];
}

export interface DsaTopic {
  name: string;
  path: string;
  url: string;
  problems: DsaProblem[];
}

export interface DsaProgress {
  topics: DsaTopic[];
  updatedAt: string | null;
  fetchedAt: number;
}

interface TreeEntry {
  path: string;
  type: 'blob' | 'tree';
}

const enc = (path: string) => path.split('/').map(encodeURIComponent).join('/');

function topicName(raw: string): string {
  const trimmed = raw.trim();
  // "Two-Pointer" -> "Two Pointer", but keep "In-place Reversal of a LinkedList".
  const name = (trimmed.includes(' ') ? trimmed : trimmed.replace(/[-_]+/g, ' ')).replace(/\s+/g, ' ');
  // "HEAP PATTERN" -> "Heap Pattern"; leave mixed-case names alone.
  if (name === name.toUpperCase() && /[A-Z]{3,}/.test(name) && !/^DP\b/.test(name)) {
    return name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return name;
}

function humanize(slug: string): string {
  const s = slug.replace(/[-_]+/g, ' ').trim();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function solutionLabel(file: string): string {
  const base = file.replace(/\.cpp$/i, '');
  const known: Record<string, string> = {
    'brute-force': 'Brute force',
    bruteforce: 'Brute force',
    optimal: 'Optimal',
    final: 'Final',
    'two-pointer': 'Two pointer',
    main: 'Solution',
  };
  if (known[base.toLowerCase()]) return known[base.toLowerCase()];
  const m = base.match(/^approach[-_ ]?(\d+)$/i);
  if (m) return `Approach ${m[1]}`;
  return humanize(base);
}

const SOLUTION_ORDER = ['Brute force', 'Approach 1', 'First approach', 'Two pointer', 'Approach 2', 'Optimal', 'Final'];
const solutionRank = (label: string) => {
  const i = SOLUTION_ORDER.indexOf(label);
  return i === -1 ? SOLUTION_ORDER.length : i;
};

type ReadmeMeta = Pick<DsaProblem, 'title' | 'difficulty' | 'problemUrl' | 'problemLabel'>;

function parseReadme(md: string): ReadmeMeta {
  const raw = md.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? '';
  // "Two Sum (LeetCode #1)" -> title "Two Sum", label "LeetCode #1"
  const tag = raw.match(/\s*\(([^)]*#\s*\d+)\)\s*$/);
  const heading = tag ? raw.slice(0, tag.index).trim() : raw;
  const row = md.match(/\|\s*\[[^\]]*\]\(([^)]+)\)\s*\|\s*(Easy|Medium|Hard)\s*\|/i);
  const difficulty = row
    ? ((row[2].charAt(0).toUpperCase() + row[2].slice(1).toLowerCase()) as Difficulty)
    : null;
  return { title: heading, difficulty, problemUrl: row ? row[1] : null, problemLabel: tag ? tag[1].replace(/#\s+/, '#') : null };
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal, headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json() as Promise<T>;
}

export async function fetchDsaProgress(signal?: AbortSignal): Promise<DsaProgress> {
  const api = `https://api.github.com/repos/${DSA_OWNER}/${DSA_REPO}`;
  const [tree, commits] = await Promise.all([
    getJson<{ tree: TreeEntry[] }>(`${api}/git/trees/HEAD?recursive=1`, signal),
    getJson<Array<{ commit: { committer: { date: string } } }>>(`${api}/commits?per_page=1`, signal).catch(() => []),
  ]);

  const entries = tree.tree.filter((e) => !e.path.split('/').some((seg) => seg.startsWith('.')));

  const topicPaths = entries
    .filter((e) => e.type === 'tree' && !e.path.includes('/'))
    .map((e) => e.path)
    .filter((p) => !IGNORED_TOPICS.has(p.trim().toLowerCase()));

  const topics: DsaTopic[] = await Promise.all(
    topicPaths.map(async (topicPath) => {
      const problemDirs = entries
        .filter((e) => e.type === 'tree' && e.path.startsWith(`${topicPath}/`) && e.path.split('/').length === 2)
        .map((e) => e.path);

      const problems = await Promise.all(
        problemDirs.map(async (dir): Promise<DsaProblem | null> => {
          const files = entries.filter((e) => e.type === 'blob' && e.path.startsWith(`${dir}/`) && e.path.split('/').length === 3);
          const cpp = files.filter((f) => /\.cpp$/i.test(f.path));
          if (cpp.length === 0) return null;

          const slug = dir.split('/')[1];
          let meta: ReadmeMeta = { title: '', difficulty: null, problemUrl: null, problemLabel: null };
          const readme = files.find((f) => /\/readme\.md$/i.test(f.path));
          if (readme) {
            try {
              const res = await fetch(`https://raw.githubusercontent.com/${DSA_OWNER}/${DSA_REPO}/HEAD/${enc(readme.path)}`, { signal });
              if (res.ok) meta = parseReadme(await res.text());
            } catch {
              /* title falls back to the folder name */
            }
          }

          return {
            slug,
            title: meta.title || humanize(slug),
            difficulty: meta.difficulty,
            problemUrl: meta.problemUrl,
            problemLabel: meta.problemLabel,
            codeUrl: `${DSA_REPO_URL}/tree/HEAD/${enc(dir)}`,
            solutions: cpp
              .map((f) => ({ label: solutionLabel(f.path.split('/')[2]), url: `${DSA_REPO_URL}/blob/HEAD/${enc(f.path)}` }))
              .sort((a, b) => solutionRank(a.label) - solutionRank(b.label)),
          };
        }),
      );

      return {
        name: topicName(topicPath),
        path: topicPath,
        url: `${DSA_REPO_URL}/tree/HEAD/${enc(topicPath)}`,
        problems: problems.filter((p): p is DsaProblem => p !== null).sort((a, b) => a.title.localeCompare(b.title)),
      };
    }),
  );

  // Topics with progress first (most solved first), then the rest A–Z.
  topics.sort((a, b) => b.problems.length - a.problems.length || a.name.localeCompare(b.name));

  return { topics, updatedAt: commits[0]?.commit.committer.date ?? null, fetchedAt: Date.now() };
}

const CACHE_KEY = 'dsa-progress-v2';
const CACHE_MS = 10 * 60 * 1000;

export function readCachedProgress(): DsaProgress | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as DsaProgress) : null;
  } catch {
    return null;
  }
}

export function isFresh(p: DsaProgress | null): boolean {
  return !!p && Date.now() - p.fetchedAt < CACHE_MS;
}

export function cacheProgress(p: DsaProgress): void {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(p));
  } catch {
    /* storage full or blocked: just skip caching */
  }
}

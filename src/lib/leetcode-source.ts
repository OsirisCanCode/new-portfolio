// Server-side LeetCode fetch. LeetCode's GraphQL API can't be called from a
// browser (no CORS), so this runs in the Cloudflare Pages Function
// (functions/api/leetcode.ts) and in the Vite dev server (vite.config.ts).
// The username is fixed here so the endpoint can't be used as an open proxy.

export const LEETCODE_USERNAME = 'R2WOBc1twG';
export const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;

export interface LeetCodeStats {
  username: string;
  profileUrl: string;
  solved: { all: number; easy: number; medium: number; hard: number };
  totals: { all: number; easy: number; medium: number; hard: number };
  ranking: number | null;
  streak: number;
  activeDays: number;
  calendar: Record<string, number>; // unix day (seconds) -> submissions
  tags: Array<{ name: string; solved: number }>;
  recent: Array<{ title: string; slug: string; timestamp: number }>;
  contest: { rating: number; attended: number; topPercentage: number | null } | null;
  fetchedAt: number;
}

const QUERY = `
query portfolio($username: String!) {
  allQuestionsCount { difficulty count }
  matchedUser(username: $username) {
    profile { ranking }
    submitStatsGlobal { acSubmissionNum { difficulty count } }
    userCalendar { streak totalActiveDays submissionCalendar }
    tagProblemCounts {
      advanced { tagName problemsSolved }
      intermediate { tagName problemsSolved }
      fundamental { tagName problemsSolved }
    }
  }
  recentAcSubmissionList(username: $username, limit: 15) { title titleSlug timestamp }
  userContestRanking(username: $username) { attendedContestsCount rating topPercentage }
}`;

type Count = { difficulty: string; count: number };
type Tag = { tagName: string; problemsSolved: number };

interface GraphQLResponse {
  data?: {
    allQuestionsCount: Count[];
    matchedUser: {
      profile: { ranking: number | null };
      submitStatsGlobal: { acSubmissionNum: Count[] };
      userCalendar: { streak: number; totalActiveDays: number; submissionCalendar: string } | null;
      tagProblemCounts: { advanced: Tag[]; intermediate: Tag[]; fundamental: Tag[] } | null;
    } | null;
    recentAcSubmissionList: Array<{ title: string; titleSlug: string; timestamp: string }> | null;
    userContestRanking: { attendedContestsCount: number; rating: number; topPercentage: number | null } | null;
  };
  errors?: unknown;
}

const byDifficulty = (rows: Count[]) => {
  const get = (d: string) => rows.find((r) => r.difficulty === d)?.count ?? 0;
  return { all: get('All'), easy: get('Easy'), medium: get('Medium'), hard: get('Hard') };
};

export async function fetchLeetCodeStats(): Promise<LeetCodeStats> {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: LEETCODE_PROFILE_URL,
      'User-Agent': 'Mozilla/5.0 (portfolio stats)',
    },
    body: JSON.stringify({ query: QUERY, variables: { username: LEETCODE_USERNAME } }),
  });
  if (!res.ok) throw new Error(`LeetCode ${res.status}`);
  const json = (await res.json()) as GraphQLResponse;
  const d = json.data;
  if (!d?.matchedUser) throw new Error('LeetCode user not found');

  const u = d.matchedUser;
  let calendar: Record<string, number>;
  try {
    calendar = JSON.parse(u.userCalendar?.submissionCalendar ?? '{}');
  } catch {
    calendar = {};
  }

  const tagCounts = new Map<string, number>();
  const tp = u.tagProblemCounts;
  for (const t of [...(tp?.fundamental ?? []), ...(tp?.intermediate ?? []), ...(tp?.advanced ?? [])]) {
    tagCounts.set(t.tagName, Math.max(tagCounts.get(t.tagName) ?? 0, t.problemsSolved));
  }

  const seen = new Set<string>();
  const recent = (d.recentAcSubmissionList ?? [])
    .filter((s) => (seen.has(s.titleSlug) ? false : (seen.add(s.titleSlug), true)))
    .slice(0, 6)
    .map((s) => ({ title: s.title, slug: s.titleSlug, timestamp: Number(s.timestamp) }));

  const ranking = u.profile.ranking;
  const contest = d.userContestRanking;

  return {
    username: LEETCODE_USERNAME,
    profileUrl: LEETCODE_PROFILE_URL,
    solved: byDifficulty(u.submitStatsGlobal.acSubmissionNum),
    totals: byDifficulty(d.allQuestionsCount),
    // LeetCode caps unranked profiles at ~5,000,000; that number isn't meaningful.
    ranking: ranking && ranking < 5_000_000 ? ranking : null,
    streak: u.userCalendar?.streak ?? 0,
    activeDays: u.userCalendar?.totalActiveDays ?? 0,
    calendar,
    tags: [...tagCounts]
      .map(([name, solved]) => ({ name, solved }))
      .filter((t) => t.solved > 0)
      .sort((a, b) => b.solved - a.solved || a.name.localeCompare(b.name)),
    recent,
    contest:
      contest && contest.attendedContestsCount > 0
        ? { rating: Math.round(contest.rating), attended: contest.attendedContestsCount, topPercentage: contest.topPercentage }
        : null,
    fetchedAt: Date.now(),
  };
}

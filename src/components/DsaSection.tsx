import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import {
  DSA_REPO_URL,
  cacheProgress,
  fetchDsaProgress,
  isFresh,
  readCachedProgress,
  type Difficulty,
  type DsaProgress,
  type DsaTopic,
} from '../lib/dsa';
import {
  LEETCODE_PROFILE_URL,
  isLeetCodeFresh,
  loadLeetCode,
  readCachedLeetCode,
  type LeetCodeStats,
} from '../lib/leetcode';

const ORANGE = '#FD5201';
// LeetCode's own difficulty colours, so the numbers read the way they do there.
const DIFF: Record<Difficulty, string> = { Easy: '#00B8A3', Medium: '#FFC01E', Hard: '#EF4743' };

const pad = (n: number) => String(n).padStart(2, '0');
const fmt = (n: number) => n.toLocaleString('en-US');

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
function timeAgo(unixSeconds: number, nowMs: number): string {
  const diff = unixSeconds - nowMs / 1000;
  const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
    ['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return 'just now';
}

const Label = ({ children }: { children: ReactNode }) => (
  <p className="m-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">{children}</p>
);

const ExtLink = ({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`dsa-link inline-flex items-center gap-1 underline decoration-white/30 underline-offset-4 hover:decoration-white ${className}`}
  >
    {children} <ArrowUpRight size={12} aria-hidden="true" />
  </a>
);

// ─── Activity heatmap (last 16 weeks, UTC days like LeetCode) ───────────────
const WEEKS = 16;
function Heatmap({ calendar, now }: { calendar: Record<string, number>; now: number }) {
  const day = 86400;
  const today = Math.floor(now / 1000 / day) * day;
  const todayDow = new Date(today * 1000).getUTCDay();
  const start = today - (WEEKS * 7 - 1 - (6 - todayDow)) * day;
  const cells = Array.from({ length: WEEKS * 7 }, (_, i) => {
    const t = start + i * day;
    return { t, n: t > today ? -1 : (calendar[String(t)] ?? 0) };
  });
  const shade = (n: number) =>
    n < 0 ? 'transparent' : n === 0 ? 'rgba(255,255,255,0.08)' : n <= 2 ? `${ORANGE}66` : n <= 5 ? `${ORANGE}B3` : ORANGE;

  return (
    <div
      className="grid w-max gap-[3px]"
      style={{ gridTemplateRows: 'repeat(7, 10px)', gridAutoFlow: 'column', gridAutoColumns: '10px' }}
      role="img"
      aria-label={`Submissions over the last ${WEEKS} weeks`}
    >
      {cells.map(({ t, n }) => (
        <span
          key={t}
          className="rounded-[2px]"
          style={{ background: shade(n) }}
          title={n >= 0 ? `${n} submission${n === 1 ? '' : 's'} on ${new Date(t * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })}` : undefined}
        />
      ))}
    </div>
  );
}

// ─── LeetCode panel ─────────────────────────────────────────────────────────
function LeetCodePanel({ lc, error }: { lc: LeetCodeStats | null; error: boolean }) {
  if (!lc) {
    return (
      <div className="grid border-l border-t border-white/15 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="min-h-[220px] border-b border-r border-white/15 p-5">
            {error ? (
              i === 0 && (
                <p className="m-0 text-sm text-white/75">
                  LeetCode stats aren&rsquo;t loading right now. <ExtLink href={LEETCODE_PROFILE_URL}>See my profile</ExtLink>
                </p>
              )
            ) : (
              <div className="h-full w-full animate-pulse bg-white/[0.05]" />
            )}
          </div>
        ))}
      </div>
    );
  }

  const levels: Array<[Difficulty, number, number]> = [
    ['Easy', lc.solved.easy, lc.totals.easy],
    ['Medium', lc.solved.medium, lc.totals.medium],
    ['Hard', lc.solved.hard, lc.totals.hard],
  ];
  const mix = Math.max(lc.solved.all, 1);

  return (
    <div className="grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-3">
      {/* Solved by difficulty */}
      <div className="flex flex-col gap-5 border-b border-r border-white/15 p-5 sm:p-6">
        <Label>Problems solved</Label>
        <p className="m-0 flex items-baseline gap-2">
          <span className="font-medium tabular-nums leading-none tracking-tight" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}>
            {lc.solved.all}
          </span>
          <span className="text-sm tabular-nums text-white/55">/ {fmt(lc.totals.all)}</span>
        </p>
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/10" role="img" aria-label={`${lc.solved.easy} easy, ${lc.solved.medium} medium, ${lc.solved.hard} hard`}>
          {levels.map(([d, n]) => n > 0 && <span key={d} style={{ width: `${(n / mix) * 100}%`, background: DIFF[d] }} />)}
        </div>
        <dl className="m-0 grid grid-cols-3 gap-3">
          {levels.map(([d, n, total]) => (
            <div key={d} className="flex flex-col-reverse gap-1">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em]" style={{ color: DIFF[d] }}>{d}</dt>
              <dd className="m-0 text-lg font-medium tabular-nums leading-none">
                {n}
                <span className="ml-1 text-[11px] text-white/45">/{fmt(total)}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Activity */}
      <div className="flex flex-col gap-5 border-b border-r border-white/15 p-5 sm:p-6">
        <Label>Activity</Label>
        <dl className="m-0 flex flex-wrap gap-x-8 gap-y-4">
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">Active days</dt>
            <dd className="m-0 text-2xl font-medium tabular-nums leading-none">{lc.activeDays}</dd>
          </div>
          <div className="flex flex-col-reverse gap-1">
            <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">Best streak</dt>
            <dd className="m-0 text-2xl font-medium tabular-nums leading-none">{lc.streak}<span className="ml-1 text-sm text-white/55">d</span></dd>
          </div>
          {lc.contest && (
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">Contest rating</dt>
              <dd className="m-0 text-2xl font-medium tabular-nums leading-none">{fmt(lc.contest.rating)}</dd>
            </div>
          )}
          {lc.ranking && (
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">Global rank</dt>
              <dd className="m-0 text-2xl font-medium tabular-nums leading-none">{fmt(lc.ranking)}</dd>
            </div>
          )}
        </dl>
        <div className="flex flex-col gap-2 overflow-x-auto">
          <Heatmap calendar={lc.calendar} now={lc.fetchedAt} />
          <p className="m-0 text-[10px] uppercase tracking-[0.14em] text-white/45">Last {WEEKS} weeks</p>
        </div>
      </div>

      {/* Topics + recent */}
      <div className="flex flex-col gap-5 border-b border-r border-white/15 p-5 sm:p-6 md:col-span-2 lg:col-span-1">
        <Label>Topics on LeetCode</Label>
        <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
          {lc.tags.slice(0, 9).map((t) => (
            <li key={t.name} className="flex items-center gap-1.5 border border-white/20 px-2 py-1 text-[11px] font-medium">
              {t.name}
              <span className="tabular-nums text-white/50">{t.solved}</span>
            </li>
          ))}
        </ul>
        {lc.recent.length > 0 && (
          <div className="flex flex-col gap-2">
            <Label>Recently solved</Label>
            <ul className="m-0 flex list-none flex-col p-0">
              {lc.recent.slice(0, 4).map((s) => (
                <li key={s.slug} className="flex items-baseline justify-between gap-3 border-b border-white/10 py-1.5 last:border-b-0">
                  <a
                    href={`https://leetcode.com/problems/${s.slug}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dsa-link min-w-0 truncate text-[13px] font-medium hover:underline hover:underline-offset-4"
                  >
                    {s.title}
                  </a>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.1em] text-white/45">{timeAgo(s.timestamp, lc.fetchedAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Section ────────────────────────────────────────────────────────────────
export default function DsaSection() {
  const [data, setData] = useState<DsaProgress | null>(() => readCachedProgress());
  const [error, setError] = useState(false);
  const [lc, setLc] = useState<LeetCodeStats | null>(() => readCachedLeetCode());
  const [lcError, setLcError] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const aborted = (e: unknown) => (e as Error)?.name === 'AbortError';
    if (!isFresh(data)) {
      fetchDsaProgress(ctrl.signal)
        .then((fresh) => { cacheProgress(fresh); setData(fresh); setError(false); })
        .catch((e) => { if (!aborted(e)) setError(true); });
    }
    if (!isLeetCodeFresh(lc)) {
      loadLeetCode(ctrl.signal)
        .then((fresh) => { setLc(fresh); setLcError(false); })
        .catch((e) => { if (!aborted(e)) setLcError(true); });
    }
    return () => ctrl.abort();
    // Fetch once on mount; cached data renders immediately meanwhile.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const topics = useMemo(() => data?.topics ?? [], [data]);
  const started = topics.filter((t) => t.problems.length > 0);
  const solved = started.reduce((n, t) => n + t.problems.length, 0);
  const solutions = started.reduce((n, t) => n + t.problems.reduce((m, p) => m + p.solutions.length, 0), 0);

  const active: DsaTopic | undefined = topics.find((t) => t.path === selected) ?? started[0] ?? topics[0];
  const tabs = active && !started.includes(active) ? [...started, active] : started;

  return (
    <div className="flex flex-1 flex-col gap-8 sm:gap-10 text-white">
      <style>{`
        .dsa-tile { transition: background-color 0.2s ease, color 0.2s ease; }
        .dsa-tile:hover:not([aria-pressed="true"]) { background-color: rgba(255,255,255,0.12); }
        .dsa-tile:focus-visible, .dsa-tab:focus-visible, .dsa-link:focus-visible, .dsa-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        .dsa-row { transition: background-color 0.2s ease; }
        .dsa-row:hover { background-color: rgba(255,255,255,0.04); }
        .dsa-chip { transition: background-color 0.2s ease, color 0.2s ease; }
        .dsa-chip:hover { background-color: #fff; color: #000; }
        .dsa-btn { transition: background-color 0.2s ease, color 0.2s ease; }
        .dsa-btn:hover { background-color: #fff; color: #000; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-white/15 pb-5 sm:pb-6">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">03 — DSA Practice</p>
          <h2
            className="m-0 uppercase"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 8rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.88 }}
          >
            What I&rsquo;m <span style={{ opacity: 0.3 }}>Solving</span>
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={LEETCODE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="dsa-btn inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            <SiLeetcode aria-hidden="true" className="h-3.5 w-3.5" style={{ color: DIFF.Medium }} /> LeetCode <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href={DSA_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="dsa-btn inline-flex items-center gap-2 border border-white/30 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            DSA-in-Cpp repo <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* ── LeetCode ───────────────────────────────────────────── */}
      <section aria-labelledby="dsa-lc" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="dsa-lc" className="m-0 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
            <SiLeetcode aria-hidden="true" className="h-3.5 w-3.5" style={{ color: DIFF.Medium }} /> LeetCode
          </h3>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">Live · updates as I solve</span>
        </div>
        <LeetCodePanel lc={lc} error={lcError} />
      </section>

      {/* ── GitHub pattern tracker ─────────────────────────────── */}
      <section aria-labelledby="dsa-gh" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h3 id="dsa-gh" className="m-0 text-[11px] font-bold uppercase tracking-[0.16em]">
            Patterns · my C++ notes on GitHub
          </h3>
          <p className="m-0 flex flex-wrap gap-x-4 gap-y-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
            {data && (
              <>
                <span><span className="tabular-nums text-white">{pad(solved)}</span> problems</span>
                <span><span className="tabular-nums text-white">{pad(solutions)}</span> solutions</span>
                <span><span className="tabular-nums text-white">{pad(started.length)}/{pad(topics.length)}</span> topics started</span>
              </>
            )}
            {data?.updatedAt && <span>Updated {formatDate(data.updatedAt)}</span>}
          </p>
        </div>

        {!data && error && (
          <p className="m-0 border border-white/20 px-5 py-6 text-sm text-white/75">
            Couldn&rsquo;t reach GitHub just now. <ExtLink href={DSA_REPO_URL}>See the DSA-in-Cpp repository</ExtLink>
          </p>
        )}

        {/* Topic dashboard */}
        <div className="grid grid-cols-2 border-l border-t border-white/15 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6" role="list">
          {data
            ? topics.map((t) => {
                const n = t.problems.length;
                const isActive = active?.path === t.path;
                return (
                  <div key={t.path} role="listitem" className="border-b border-r border-white/15">
                    <button
                      type="button"
                      onClick={() => setSelected(t.path)}
                      aria-pressed={isActive}
                      className="dsa-tile flex h-full w-full flex-col justify-between gap-3 px-3.5 py-3 text-left sm:px-4"
                      style={
                        isActive
                          ? { background: '#fff', color: '#000' }
                          : n > 0
                            ? { background: 'rgba(255,255,255,0.07)', color: '#fff' }
                            : { background: 'transparent', color: 'rgba(255,255,255,0.5)' }
                      }
                    >
                      <span className="text-[12px] font-semibold leading-snug">{t.name}</span>
                      <span className="flex items-end justify-between gap-2">
                        <span
                          className="text-2xl font-medium tabular-nums leading-none tracking-tight"
                          style={n > 0 && !isActive ? { color: ORANGE } : undefined}
                        >
                          {n > 0 ? pad(n) : '—'}
                        </span>
                        <span className="text-[9px] font-bold uppercase tracking-[0.14em] opacity-70">
                          {n > 0 ? (n === 1 ? 'Problem' : 'Problems') : 'Up next'}
                        </span>
                      </span>
                    </button>
                  </div>
                );
              })
            : Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="h-[76px] border-b border-r border-white/15">
                  {!error && <div className="h-full w-full animate-pulse bg-white/[0.05]" />}
                </div>
              ))}
        </div>

        {/* Tabs + problems */}
        {active && (
          <div className="mt-3 flex flex-col">
            <div className="flex overflow-x-auto border-b border-white/20" role="tablist" aria-label="DSA topics">
              {tabs.map((t) => {
                const isActive = t.path === active.path;
                return (
                  <button
                    key={t.path}
                    type="button"
                    role="tab"
                    id={`dsa-tab-${t.path}`}
                    aria-selected={isActive}
                    aria-controls="dsa-panel"
                    onClick={() => setSelected(t.path)}
                    className={[
                      'dsa-tab -mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] transition-colors',
                      isActive ? 'border-white text-white' : 'border-transparent text-white/50 hover:text-white',
                    ].join(' ')}
                  >
                    {t.name}
                    <span className="tabular-nums opacity-60">{pad(t.problems.length)}</span>
                  </button>
                );
              })}
            </div>

            <div id="dsa-panel" role="tabpanel" aria-labelledby={`dsa-tab-${active.path}`}>
              {active.problems.length === 0 ? (
                <p className="m-0 py-6 text-sm text-white/65">
                  Not started yet. Problems show up here as soon as I push them to GitHub.
                </p>
              ) : (
                <ol className="m-0 list-none p-0">
                  {active.problems.map((p, i) => (
                    <li
                      key={p.slug}
                      className="dsa-row grid grid-cols-[2rem_1fr] items-start gap-x-3 gap-y-2.5 border-b border-white/10 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:px-2"
                    >
                      <span className="pt-0.5 text-[11px] font-semibold tabular-nums text-white/50 sm:pt-0">{pad(i + 1)}</span>

                      <div className="flex min-w-0 flex-col gap-2">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <a
                            href={p.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="dsa-link text-base font-semibold leading-snug hover:underline hover:underline-offset-4 sm:text-lg"
                          >
                            {p.title}
                          </a>
                          {p.difficulty && (
                            <span
                              className="border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]"
                              style={{ color: DIFF[p.difficulty], borderColor: `${DIFF[p.difficulty]}66` }}
                            >
                              {p.difficulty}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {p.solutions.map((s) => (
                            <a
                              key={s.url}
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="dsa-chip dsa-link border border-white/25 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]"
                            >
                              {s.label}
                            </a>
                          ))}
                        </div>
                      </div>

                      {p.problemUrl && (
                        <ExtLink
                          href={p.problemUrl}
                          className="col-start-2 justify-self-start text-[11px] font-bold uppercase tracking-[0.14em] sm:col-start-auto sm:justify-self-end"
                        >
                          {p.problemLabel ?? 'Problem'}
                        </ExtLink>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

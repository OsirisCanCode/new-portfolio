import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  DSA_REPO_URL,
  cacheProgress,
  fetchDsaProgress,
  isFresh,
  readCachedProgress,
  type DsaProgress,
  type DsaTopic,
} from '../lib/dsa';

const INK = '#1a1a1a';
const ORANGE = '#FD5201';

const pad = (n: number) => String(n).padStart(2, '0');

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function DsaSection() {
  const [data, setData] = useState<DsaProgress | null>(() => readCachedProgress());
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (isFresh(data)) return;
    const ctrl = new AbortController();
    fetchDsaProgress(ctrl.signal)
      .then((fresh) => {
        cacheProgress(fresh);
        setData(fresh);
        setError(false);
      })
      .catch((e: unknown) => {
        if ((e as Error)?.name !== 'AbortError') setError(true);
      });
    return () => ctrl.abort();
    // Fetch once on mount; cached data renders immediately meanwhile.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const topics = useMemo(() => data?.topics ?? [], [data]);
  const started = topics.filter((t) => t.problems.length > 0);
  const solved = started.reduce((n, t) => n + t.problems.length, 0);
  const solutions = started.reduce((n, t) => n + t.problems.reduce((m, p) => m + p.solutions.length, 0), 0);

  const active: DsaTopic | undefined =
    topics.find((t) => t.path === selected) ?? started[0] ?? topics[0];

  const tabs = active && !started.includes(active) ? [...started, active] : started;

  return (
    <div className="flex flex-1 flex-col gap-6 sm:gap-8" style={{ color: INK }}>
      <style>{`
        .dsa-tile { transition: background-color 0.2s ease, color 0.2s ease; }
        .dsa-tile:focus-visible, .dsa-tab:focus-visible, .dsa-link:focus-visible { outline: 2px solid ${INK}; outline-offset: 2px; }
        .dsa-row { transition: background-color 0.2s ease; }
        .dsa-row:hover { background-color: rgba(0,0,0,0.05); }
        .dsa-chip { transition: background-color 0.2s ease, color 0.2s ease; }
        .dsa-chip:hover { background-color: ${INK}; color: #fff; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-black/15 pb-5 sm:pb-6">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-black/70">
            03 — DSA Practice
          </p>
          <h2
            className="m-0 uppercase"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 8rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.88 }}
          >
            What I&rsquo;m <span style={{ opacity: 0.3 }}>Solving</span>
          </h2>
        </div>

        <dl className="m-0 flex items-end gap-6 sm:gap-10">
          <div className="flex flex-col-reverse">
            <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/70">Solutions</dt>
            <dd className="m-0 text-xl font-medium tabular-nums leading-none tracking-tight">{data ? pad(solutions) : '––'}</dd>
          </div>
          <div className="flex flex-col-reverse">
            <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/70">Topics started</dt>
            <dd className="m-0 text-xl font-medium tabular-nums leading-none tracking-tight">
              {data ? `${pad(started.length)}/${pad(topics.length)}` : '––'}
            </dd>
          </div>
          <div className="flex flex-col-reverse border-l border-black/15 pl-6 text-right sm:pl-10">
            <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70">Problems solved</dt>
            <dd className="m-0 font-medium tabular-nums leading-none tracking-tight" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}>
              {data ? pad(solved) : '––'}
            </dd>
          </div>
        </dl>
      </div>

      {/* ── Source line ────────────────────────────────────────── */}
      <p className="m-0 -mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/70">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: INK }} />
          Live from GitHub
        </span>
        {data?.updatedAt && <span>· Last update {formatDate(data.updatedAt)}</span>}
        <a
          href={DSA_REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="dsa-link inline-flex items-center gap-1 underline decoration-black/30 underline-offset-4 hover:decoration-black"
        >
          · DSA-in-Cpp repo <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </p>

      {!data && error && (
        <div className="border border-black/20 px-5 py-6 text-sm font-medium">
          Couldn&rsquo;t reach GitHub just now. See my progress directly in the{' '}
          <a href={DSA_REPO_URL} target="_blank" rel="noopener noreferrer" className="dsa-link underline underline-offset-4">
            DSA-in-Cpp repository
          </a>
          .
        </div>
      )}

      {/* ── Dashboard: every topic, solved count ───────────────── */}
      <div>
        <h3 className="m-0 mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-black/70">Topics</h3>
        <div className="grid grid-cols-2 border-l border-t border-black/15 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6" role="list">
          {data
            ? topics.map((t) => {
                const n = t.problems.length;
                const isActive = active?.path === t.path;
                return (
                  <div key={t.path} role="listitem" className="border-b border-r border-black/15">
                    <button
                      type="button"
                      onClick={() => setSelected(t.path)}
                      aria-pressed={isActive}
                      className="dsa-tile flex h-full w-full flex-col justify-between gap-3 px-3.5 py-3 text-left sm:px-4"
                      style={
                        isActive
                          ? { background: '#fff', color: INK }
                          : n > 0
                            ? { background: INK, color: '#fff' }
                            : { background: 'transparent', color: 'rgba(0,0,0,0.6)' }
                      }
                    >
                      <span className="text-[12px] font-semibold leading-snug">{t.name}</span>
                      <span className="flex items-end justify-between gap-2">
                        <span className="text-2xl font-medium tabular-nums leading-none tracking-tight">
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
                <div key={i} className="h-[76px] border-b border-r border-black/15">
                  {!error && <div className="h-full w-full animate-pulse bg-black/[0.06]" />}
                </div>
              ))}
        </div>
      </div>

      {/* ── Tabs + problems for the selected topic ─────────────── */}
      {active && (
        <div className="flex flex-col">
          <div className="flex overflow-x-auto border-b border-black/20" role="tablist" aria-label="DSA topics">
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
                    isActive ? 'border-black text-black' : 'border-transparent text-black/55 hover:text-black',
                  ].join(' ')}
                >
                  {t.name}
                  <span className="tabular-nums opacity-70">{pad(t.problems.length)}</span>
                </button>
              );
            })}
          </div>

          <div id="dsa-panel" role="tabpanel" aria-labelledby={`dsa-tab-${active.path}`}>
            {active.problems.length === 0 ? (
              <p className="m-0 py-6 text-sm font-medium text-black/70">
                Not started yet. Problems will show up here as soon as I push them to GitHub.
              </p>
            ) : (
              <ol className="m-0 list-none p-0">
                {active.problems.map((p, i) => (
                  <li
                    key={p.slug}
                    className="dsa-row grid grid-cols-[2rem_1fr] items-start gap-x-3 gap-y-2.5 border-b border-black/10 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:px-2"
                  >
                    <span className="pt-0.5 text-[11px] font-semibold tabular-nums text-black/60 sm:pt-0">{pad(i + 1)}</span>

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
                            className="border border-black/30 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]"
                            style={p.difficulty === 'Easy' ? undefined : { background: INK, color: ORANGE, borderColor: INK }}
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
                            className="dsa-chip dsa-link border border-black/25 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]"
                          >
                            {s.label}
                          </a>
                        ))}
                      </div>
                    </div>

                    {p.problemUrl && (
                      <a
                        href={p.problemUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dsa-link col-start-2 inline-flex items-center gap-1 justify-self-start text-[11px] font-bold uppercase tracking-[0.14em] underline decoration-black/30 underline-offset-4 hover:decoration-black sm:col-start-auto sm:justify-self-end"
                      >
                        {p.problemLabel ?? 'Problem'} <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

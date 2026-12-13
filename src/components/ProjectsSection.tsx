import type { CSSProperties } from 'react';
import { ArrowUpRight, Lock } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

export interface Project {
  id: number;
  shortTitle: string;
  title: string;
  description: string;
  tech: string[];
  github: string; // '#' when the code is private
  live: string; // '#' when there is no live demo
  image?: string; // homepage screenshot
  accent: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

function status(p: Project): string {
  if (p.live !== '#') return 'Live';
  if (p.github !== '#') return 'Open source';
  return 'Research · private';
}

// Shown in place of a screenshot for projects without a live site.
function Placeholder({ p }: { p: Project }) {
  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-4"
      style={{
        containerType: 'inline-size',
        backgroundColor: '#0b0b0b',
        backgroundImage: `radial-gradient(120% 90% at 100% 0%, ${p.accent}38 0%, transparent 55%), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)`,
        backgroundSize: 'auto, 22px 22px, 22px 22px',
      }}
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">{p.tech[0]}</span>
      <span
        className="font-bold uppercase leading-[0.85] tracking-tight"
        // Scales with the card so long names (Psychometrics, ChronoRoute) fit on one line.
        style={{ color: p.accent, fontSize: `min(3.5rem, ${(100 / (p.shortTitle.length * 0.74)).toFixed(2)}cqw)` }}
      >
        {p.shortTitle}
      </span>
    </div>
  );
}

export default function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <div className="flex flex-1 flex-col gap-6 sm:gap-8 text-white">
      <style>{`
        .pj-card { transition: background-color 0.25s ease; }
        .pj-card:hover { background-color: rgba(255,255,255,0.035); }
        .pj-card::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 2px; background: var(--pj-accent); transform: scaleX(0); transform-origin: left; transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1); }
        .pj-card:hover::before, .pj-card:focus-within::before { transform: scaleX(1); }
        .pj-media img { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
        .pj-card:hover .pj-media img { transform: scale(1.04); }
        .pj-link { transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease; }
        .pj-link:hover { background-color: #fff; color: #000; border-color: #fff; }
        .pj-live { transition: background-color 0.2s ease, color 0.2s ease; }
        .pj-live:hover { background-color: transparent; color: #fff; }
        .pj-link:focus-visible, .pj-live:focus-visible, .pj-title:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .pj-card::before, .pj-media img { transition: none; }
          .pj-card:hover .pj-media img { transform: none; }
        }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-white/15 pb-5 sm:pb-6">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">02 — Projects</p>
          <h2
            className="m-0 uppercase"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 8rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.88 }}
          >
            What I&rsquo;ve <span style={{ opacity: 0.3 }}>Built</span>
          </h2>
        </div>
        <dl className="m-0 flex flex-col-reverse text-right">
          <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Projects</dt>
          <dd className="m-0 font-medium tabular-nums leading-none tracking-tight" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}>
            {pad(projects.length)}
          </dd>
        </dl>
      </div>

      {/* ── Grid: every project at once ────────────────────────── */}
      <ul className="m-0 grid flex-1 list-none grid-cols-1 border-l border-t border-white/15 p-0 sm:grid-cols-2 xl:grid-cols-4">
        {projects.map((p) => {
          const primary = p.live !== '#' ? p.live : p.github !== '#' ? p.github : null;
          return (
            <li
              key={p.id}
              className="pj-card relative flex flex-col border-b border-r border-white/15"
              style={{ '--pj-accent': p.accent } as CSSProperties}
            >
              {/* Media */}
              <div className="pj-media relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#0b0b0b]">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} homepage`}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                ) : (
                  <Placeholder p={p} />
                )}
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-2 w-2 shrink-0" style={{ background: p.accent }} />
                    {pad(p.id)}
                  </span>
                  <span>{status(p)}</span>
                </div>

                <h3 className="m-0 text-[1.35rem] font-bold uppercase leading-[0.95] tracking-tight sm:text-[1.5rem]">
                  {primary ? (
                    <a href={primary} target="_blank" rel="noopener noreferrer" className="pj-title hover:underline hover:decoration-2 hover:underline-offset-4">
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )}
                </h3>

                <p className="m-0 text-sm leading-relaxed text-white/70">{p.description}</p>

                <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                  {p.tech.map((t) => (
                    <li key={t} className="border border-white/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/75">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                  {p.live !== '#' && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pj-live inline-flex items-center gap-1.5 border border-white bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                      aria-label={`${p.title} live site`}
                    >
                      Live <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                  {p.github !== '#' ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pj-link inline-flex items-center gap-1.5 border border-white/30 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em]"
                      aria-label={`${p.title} source code on GitHub`}
                    >
                      <SiGithub size={12} aria-hidden="true" /> Code
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-1 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
                      <Lock size={12} aria-hidden="true" /> Code is private
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

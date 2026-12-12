import React, { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  SiJavascript, SiTypescript, SiPython, SiC, SiCplusplus,
  SiReact, SiHtml5, SiCss, SiTailwindcss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql,
  SiTensorflow, SiPytorch, SiScikitlearn, SiKeras,
  SiDocker, SiKubernetes, SiGooglecloud, SiLinux, SiGit, SiGithub,
} from 'react-icons/si';
import { FaJava, FaAws } from 'react-icons/fa';

// ─────────────────────────────────────────────────────────────────
// DATA — levels and percentages are Ronit's own ratings
// ─────────────────────────────────────────────────────────────────

type Level = 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';

interface Skill { name: string; level: Level; pct: number; Icon: IconType }
interface Category { key: string; color: string; skills: Skill[] }

const categories: Category[] = [
  {
    key: 'Languages',
    color: '#7F77DD',
    skills: [
      { name: 'JavaScript', level: 'Expert',       pct: 95, Icon: SiJavascript },
      { name: 'TypeScript', level: 'Expert',       pct: 90, Icon: SiTypescript },
      { name: 'Python',     level: 'Advanced',     pct: 85, Icon: SiPython },
      { name: 'Java',       level: 'Advanced',     pct: 75, Icon: FaJava },
      { name: 'C',          level: 'Intermediate', pct: 65, Icon: SiC },
      { name: 'C++',        level: 'Intermediate', pct: 60, Icon: SiCplusplus },
    ],
  },
  {
    key: 'Frontend',
    color: '#D85A30',
    skills: [
      { name: 'React',        level: 'Expert',   pct: 95, Icon: SiReact },
      { name: 'HTML5',        level: 'Expert',   pct: 95, Icon: SiHtml5 },
      { name: 'CSS3',         level: 'Expert',   pct: 90, Icon: SiCss },
      { name: 'Tailwind CSS', level: 'Advanced', pct: 85, Icon: SiTailwindcss },
      { name: 'Bootstrap',    level: 'Advanced', pct: 80, Icon: SiBootstrap },
    ],
  },
  {
    key: 'Backend',
    color: '#1D9E75',
    skills: [
      { name: 'Node.js',    level: 'Expert',       pct: 90, Icon: SiNodedotjs },
      { name: 'Express.js', level: 'Expert',       pct: 90, Icon: SiExpress },
      { name: 'MongoDB',    level: 'Advanced',     pct: 80, Icon: SiMongodb },
      { name: 'PostgreSQL', level: 'Advanced',     pct: 78, Icon: SiPostgresql },
      { name: 'MySQL',      level: 'Intermediate', pct: 70, Icon: SiMysql },
    ],
  },
  {
    key: 'AI / ML',
    color: '#378ADD',
    skills: [
      { name: 'Scikit-learn', level: 'Advanced',     pct: 82, Icon: SiScikitlearn },
      { name: 'TensorFlow',   level: 'Advanced',     pct: 80, Icon: SiTensorflow },
      { name: 'PyTorch',      level: 'Advanced',     pct: 78, Icon: SiPytorch },
      { name: 'Keras',        level: 'Intermediate', pct: 65, Icon: SiKeras },
    ],
  },
  {
    key: 'DevOps',
    color: '#E85D24',
    skills: [
      { name: 'Git',        level: 'Expert',   pct: 95, Icon: SiGit },
      { name: 'GitHub',     level: 'Expert',   pct: 95, Icon: SiGithub },
      { name: 'Linux',      level: 'Advanced', pct: 85, Icon: SiLinux },
      { name: 'AWS',        level: 'Beginner', pct: 10, Icon: FaAws },
      { name: 'GCP',        level: 'Beginner', pct: 10, Icon: SiGooglecloud },
      { name: 'Docker',     level: 'Beginner', pct: 9,  Icon: SiDocker },
      { name: 'Kubernetes', level: 'Beginner', pct: 8,  Icon: SiKubernetes },
    ],
  },
];

const totalSkills = categories.reduce((n, c) => n + c.skills.length, 0);
const LEVELS: Level[] = ['Expert', 'Advanced', 'Intermediate', 'Beginner'];
const countAt = (level: Level) =>
  categories.reduce((n, c) => n + c.skills.filter((s) => s.level === level).length, 0);

const INK = '#1a1a1a';
const PAPER = '#F5F0E6';

// ─────────────────────────────────────────────────────────────────

export default function SkillsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    if (revealed) return;
    const el = gridRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setRevealed(true); },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <div className="flex flex-1 flex-col gap-6 sm:gap-8">
      <style>{`
        .sk-fill { transform: scaleX(0); transform-origin: left; transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
        .sk-revealed .sk-fill { transform: scaleX(1); }
        .sk-row { transition: background-color 0.2s ease; }
        .sk-row:hover { background-color: rgba(0,0,0,0.035); }
        .sk-row:hover .sk-icon { color: var(--sk-color); }
        .sk-icon { transition: color 0.2s ease; }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-black/10 pb-5 sm:pb-6">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-black/55">
            03 — Skills
          </p>
          <h2
            className="m-0 uppercase"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 8rem)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.88 }}
          >
            What I <span style={{ opacity: 0.25 }}>Know</span>
          </h2>
        </div>

        <dl className="m-0 flex items-end gap-6 sm:gap-10">
          {LEVELS.map((level) => (
            <div key={level} className="hidden flex-col-reverse md:flex">
              <dt className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-black/55">{level}</dt>
              <dd className="m-0 text-xl font-medium tabular-nums leading-none tracking-tight">
                {String(countAt(level)).padStart(2, '0')}
              </dd>
            </div>
          ))}
          <div className="flex flex-col-reverse md:border-l md:border-black/10 md:pl-10 md:text-right">
            <dt className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/55">
              Tools &amp; Technologies
            </dt>
            <dd className="m-0 font-medium tabular-nums leading-none tracking-tight" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.75rem)' }}>
              {totalSkills}
            </dd>
          </div>
        </dl>
      </div>

      {/* ── Grid ───────────────────────────────────────────────── */}
      <div
        ref={gridRef}
        className={[
          'grid flex-1 grid-cols-1 border-l border-t border-black/10 min-[480px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
          revealed ? 'sk-revealed' : '',
        ].join(' ')}
      >
        {categories.map((cat, ci) => (
          <section
            key={cat.key}
            aria-labelledby={`sk-${ci}`}
            className="flex flex-col border-b border-r border-black/10"
            style={{ background: PAPER, '--sk-color': cat.color } as React.CSSProperties}
          >
            <header className="flex items-center justify-between gap-3 border-b border-black/10 px-4 py-3.5 sm:px-5">
              <h3 id={`sk-${ci}`} className="m-0 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-black/80">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full" style={{ background: cat.color }} />
                {cat.key}
              </h3>
              <span className="text-[11px] font-semibold tabular-nums text-black/50">
                {String(cat.skills.length).padStart(2, '0')}
              </span>
            </header>

            <ul className="m-0 flex list-none flex-col p-0">
              {cat.skills.map(({ name, level, pct, Icon }, si) => (
                <li
                  key={name}
                  className="sk-row flex flex-col gap-2.5 border-b border-black/[0.06] px-4 py-3 last:border-b-0 sm:px-5"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon aria-hidden="true" className="sk-icon h-4 w-4 shrink-0 text-black/45" />
                    <span className="min-w-0 flex-1 truncate text-sm font-medium" style={{ color: INK }}>
                      {name}
                    </span>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-black/55">
                      {level}
                    </span>
                  </div>
                  <div
                    className="h-[3px] w-full overflow-hidden rounded-full bg-black/[0.09]"
                    role="img"
                    aria-label={`${name}: ${level}`}
                  >
                    <div
                      className="sk-fill h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: cat.color,
                        transitionDelay: revealed ? `${ci * 0.06 + si * 0.05}s` : '0s',
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-xs text-black/55">
          {totalSkills} skills &amp; counting
        </p>
        <div className="inline-flex items-center gap-2 rounded-full border border-black/15 px-3.5 py-1.5 text-xs text-black/70">
          <span className="inline-block h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-green-500" />
          Open to new projects
        </div>
      </div>
    </div>
  );
}

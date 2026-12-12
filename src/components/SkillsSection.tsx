import { useEffect, useRef, useState } from 'react';
import type { IconType } from 'react-icons';
import {
  SiJavascript, SiTypescript, SiPython, SiOpenjdk, SiC, SiCplusplus,
  SiReact, SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiGreensock, SiFramer,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiMysql,
  SiScikitlearn, SiTensorflow, SiPytorch, SiPandas, SiNumpy, SiKeras, SiOpenai,
  SiGit, SiGithub, SiLinux, SiVite, SiNetlify, SiCloudflare,
  SiDocker, SiKubernetes, SiGooglecloud,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Boxes, Database, Layers, MessageSquareCode, Network, Webhook } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────
// DATA — edit here. Levels map to the 4-step meter.
// ─────────────────────────────────────────────────────────────────

type Level = 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner';

const LEVEL_STEPS: Record<Level, number> = {
  Expert: 4,
  Advanced: 3,
  Intermediate: 2,
  Beginner: 1,
};

interface Skill {
  name: string;
  level: Level;
  Icon: IconType | LucideIcon;
}

interface Category {
  key: string;
  color: string;
  skills: Skill[];
}

const categories: Category[] = [
  {
    key: 'Languages',
    color: '#6E66D4',
    skills: [
      { name: 'JavaScript', level: 'Expert', Icon: SiJavascript },
      { name: 'TypeScript', level: 'Expert', Icon: SiTypescript },
      { name: 'Python', level: 'Advanced', Icon: SiPython },
      { name: 'Java', level: 'Advanced', Icon: SiOpenjdk },
      { name: 'SQL', level: 'Advanced', Icon: Database },
      { name: 'C', level: 'Intermediate', Icon: SiC },
      { name: 'C++', level: 'Intermediate', Icon: SiCplusplus },
    ],
  },
  {
    key: 'Frontend',
    color: '#D2502A',
    skills: [
      { name: 'React', level: 'Expert', Icon: SiReact },
      { name: 'HTML5', level: 'Expert', Icon: SiHtml5 },
      { name: 'CSS3', level: 'Expert', Icon: SiCss },
      { name: 'Tailwind CSS', level: 'Advanced', Icon: SiTailwindcss },
      { name: 'Bootstrap', level: 'Advanced', Icon: SiBootstrap },
      { name: 'GSAP', level: 'Intermediate', Icon: SiGreensock },
      { name: 'Framer Motion', level: 'Intermediate', Icon: SiFramer },
    ],
  },
  {
    key: 'Backend',
    color: '#178A66',
    skills: [
      { name: 'Node.js', level: 'Expert', Icon: SiNodedotjs },
      { name: 'Express.js', level: 'Expert', Icon: SiExpress },
      { name: 'REST APIs', level: 'Advanced', Icon: Webhook },
      { name: 'MongoDB', level: 'Advanced', Icon: SiMongodb },
      { name: 'PostgreSQL', level: 'Advanced', Icon: SiPostgresql },
      { name: 'MySQL', level: 'Intermediate', Icon: SiMysql },
    ],
  },
  {
    key: 'AI / ML',
    color: '#2F7BCB',
    skills: [
      { name: 'Scikit-learn', level: 'Advanced', Icon: SiScikitlearn },
      { name: 'TensorFlow', level: 'Advanced', Icon: SiTensorflow },
      { name: 'PyTorch', level: 'Advanced', Icon: SiPytorch },
      { name: 'Pandas', level: 'Intermediate', Icon: SiPandas },
      { name: 'NumPy', level: 'Intermediate', Icon: SiNumpy },
      { name: 'Keras', level: 'Intermediate', Icon: SiKeras },
      { name: 'Generative AI', level: 'Intermediate', Icon: SiOpenai },
      { name: 'Prompt Engineering', level: 'Intermediate', Icon: MessageSquareCode },
    ],
  },
  {
    key: 'Tools',
    color: '#8C6D1F',
    skills: [
      { name: 'Git', level: 'Expert', Icon: SiGit },
      { name: 'GitHub', level: 'Expert', Icon: SiGithub },
      { name: 'Linux', level: 'Advanced', Icon: SiLinux },
      { name: 'Vite', level: 'Advanced', Icon: SiVite },
      { name: 'Netlify', level: 'Advanced', Icon: SiNetlify },
      { name: 'Cloudflare', level: 'Intermediate', Icon: SiCloudflare },
    ],
  },
  {
    key: 'CS Fundamentals',
    color: '#B4457F',
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Intermediate', Icon: Network },
      { name: 'Object-Oriented Programming', level: 'Advanced', Icon: Boxes },
      { name: 'DBMS', level: 'Intermediate', Icon: Layers },
    ],
  },
];

/** On the roadmap: shown as "currently exploring" rather than as near-empty meters. */
const exploring: Array<{ name: string; Icon: IconType }> = [
  { name: 'Docker', Icon: SiDocker },
  { name: 'Kubernetes', Icon: SiKubernetes },
  { name: 'AWS', Icon: FaAws },
  { name: 'Google Cloud', Icon: SiGooglecloud },
];

const totalSkills =
  categories.reduce((n, c) => n + c.skills.length, 0) + exploring.length;

const LEGEND: Level[] = ['Expert', 'Advanced', 'Intermediate'];

// ─────────────────────────────────────────────────────────────────
// PIECES
// ─────────────────────────────────────────────────────────────────

function Meter({
  steps,
  color,
  delay,
  revealed,
}: {
  steps: number;
  color: string;
  delay: number;
  revealed: boolean;
}) {
  return (
    <span className="flex gap-[3px]" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="relative h-[5px] flex-1 overflow-hidden rounded-[1px] bg-black/[0.09]">
          {i < steps && (
            <span
              className="absolute inset-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                background: color,
                transform: revealed ? 'scaleX(1)' : 'scaleX(0)',
                transitionDelay: revealed ? `${delay + i * 0.07}s` : '0s',
              }}
            />
          )}
        </span>
      ))}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION BODY (rendered inside a FlowSection)
// ─────────────────────────────────────────────────────────────────

export default function SkillsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const el = gridRef.current;
    if (!el || revealed) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 border-b border-black/15 pb-6">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-black/60">03 — Skills</p>
          <h2
            className="m-0 font-bold uppercase leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(2.75rem, 7vw, 6rem)' }}
          >
            What I <span className="text-black/35">Know</span>
          </h2>
        </div>

        <div className="flex w-full items-end justify-between gap-x-10 gap-y-5 sm:w-auto sm:justify-start">
          <dl className="m-0 flex flex-col gap-2" aria-label="Proficiency scale">
            {LEGEND.map((lvl) => (
              <div key={lvl} className="flex items-center gap-3">
                <dt className="w-[52px]">
                  <Meter steps={LEVEL_STEPS[lvl]} color="#1a1a1a" delay={0} revealed />
                </dt>
                <dd className="m-0 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/60">{lvl}</dd>
              </div>
            ))}
          </dl>
          <div className="text-right">
            <p className="m-0 font-bold leading-none tracking-tight tabular-nums" style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              {totalSkills}
            </p>
            <p className="m-0 mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">
              Tools &amp; technologies
            </p>
          </div>
        </div>
      </div>

      {/* ── Category grid ──────────────────────────────────────── */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 gap-px overflow-hidden border-b border-black/15 bg-black/10 lg:grid-cols-3 xl:grid-cols-6"
      >
        {categories.map((cat, ci) => (
          <div key={cat.key} className="flex flex-col bg-[#F5F0E6]">
            <div className="flex items-baseline justify-between gap-2 border-b border-black/10 px-3 pb-3 pt-4 sm:px-4">
              <h3 className="m-0 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-black/80">
                <span className="inline-block h-2 w-2 shrink-0" style={{ background: cat.color }} />
                {cat.key}
              </h3>
              <span className="text-[11px] font-semibold tabular-nums text-black/55">
                {String(cat.skills.length).padStart(2, '0')}
              </span>
            </div>

            <ul className="m-0 flex flex-1 list-none flex-col p-0">
              {cat.skills.map((skill, si) => {
                const Icon = skill.Icon;
                return (
                  <li
                    key={skill.name}
                    className="group flex flex-col gap-2 border-b border-black/[0.06] px-3 py-2.5 last:border-b-0 sm:px-4"
                    style={{ '--cat': cat.color } as React.CSSProperties}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex min-w-0 items-start gap-2 text-[13px] font-medium leading-snug text-black/80 transition-colors group-hover:text-black">
                        <Icon
                          size={14}
                          aria-hidden="true"
                          className="mt-[2px] shrink-0 text-black/45 transition-colors duration-200 group-hover:text-[var(--cat)]"
                        />
                        {skill.name}
                      </span>
                      <span className="hidden shrink-0 pt-[2px] text-[10px] font-semibold uppercase tracking-[0.08em] text-black/55 sm:inline">
                        {skill.level}
                      </span>
                      <span className="sr-only sm:hidden">, {skill.level}</span>
                    </div>
                    <Meter
                      steps={LEVEL_STEPS[skill.level]}
                      color={cat.color}
                      delay={ci * 0.06 + si * 0.05}
                      revealed={revealed}
                    />
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* ── Footer: roadmap + availability ─────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/60">Currently exploring</span>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {exploring.map(({ name, Icon }) => (
              <li
                key={name}
                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-black/30 px-3 py-1.5 text-xs font-medium text-black/75"
              >
                <Icon size={13} aria-hidden="true" className="text-black/55" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-black/20 px-3.5 py-1.5 text-xs font-medium text-black/75">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-600" />
          </span>
          Open to new projects
        </div>
      </div>
    </>
  );
}

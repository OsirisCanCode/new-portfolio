import React, { useState, useEffect, useRef } from 'react';
import FlowArt, { FlowSection } from '../components/ui/story-scroll.tsx';
import {
  Mail,
  ExternalLink,
  Code2,
  BrainCircuit,
  Monitor,
  X,
  Eye,
  ArrowUp,
  ArrowDown,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import heroImg from '../assets/hero.webp';
import portfolioPreview from '../assets/portfolio-preview.webp';
import SkillsSection from './SkillsSection';
import SiteNav from './SiteNav';
import { scrollToSection } from '../lib/scroll';

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// ─────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────

const projects = [
  {
    id: 1,
    shortTitle: 'Portfolio',
    title: 'Portfolio Website',
    description:
      'A fast, recruiter-focused portfolio that turns identity, proof, and potential into a scannable story.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind', 'GSAP'],
    github: 'https://github.com/ronitmexson2924/new-portfolio',
    live: 'https://ronitmesxon.xyz',
    // This site can't usefully iframe itself, so it gets a screenshot.
    preview: portfolioPreview,
    accent: '#FD5201',
  },
  {
    id: 2,
    shortTitle: 'LearnOpto',
    title: 'LearnOpto',
    description:
      'A platform where a learner can find the optimum resources for his/her study needs. The outputs are totally unbiased.',
    tech: ['React', 'Node', 'AI/ML', 'Data Analysis', 'API'],
    github: 'https://github.com/ronitmexson2924/LearnOpto',
    live: 'https://learn-quest-hub-41.lovable.app',
    accent: '#34d399',
  },
  {
    id: 3,
    shortTitle: 'Algo Viz',
    title: 'Algorithm Visualizer',
    description:
      'An interactive visual tool that makes algorithmic thinking easier to understand and explain.',
    tech: ['JavaScript', 'React', 'Data Structures', 'Animation'],
    github: 'https://github.com/ronitmexson2924/Algorithm-Visulizer',
    live: 'https://ronitmexson2924.github.io/Algorithm-Visulizer/',
    accent: '#60a5fa',
  },
  {
    id: 4,
    shortTitle: 'C++ OOP',
    title: 'Inheritance in C++',
    description:
      "A tool that can teach a person about 'Inheritance in C++' by simple texts and graphs. Made as a subject project in College.",
    tech: ['HTML', 'CSS', 'JavaScript', 'Animation'],
    github: 'https://github.com/ronitmexson2924/Inheritance-in-C-',
    live: 'https://ronitmexson2924.github.io/Inheritance-in-C-/',
    accent: '#a78bfa',
  },
  {
    id: 5,
    shortTitle: 'Piano',
    title: 'Virtual Piano',
    description:
      'A beautiful, interactive virtual piano. Play musical notes with your mouse, keyboard, or touch device.',
    tech: ['React', 'Vite', 'Web Audio API', 'GSAP'],
    github: 'https://github.com/ronitmexson2924/Music-Box',
    live: 'https://music-box-virtual-piano.netlify.app',
    accent: '#f472b6',
  },
];


interface Cert {
  id: number;
  title: string;
  issuer: string;
  date: string;
  icon: typeof BrainCircuit;
  file: string;
}

const certifications: Cert[] = [
  { id: 4,  title: 'AI For Everyone',                                    issuer: 'DeepLearning.AI', date: '2025', icon: BrainCircuit, file: '/certificates/ai-for-everyone.webp'        },
  { id: 5,  title: 'Intro to Git and GitHub',                            issuer: 'Google',          date: '2024', icon: Code2,        file: '/certificates/intro-to-git-and-github.webp' },
  { id: 6,  title: 'Using Python to Interact with the Operating System', issuer: 'Google',          date: '2024', icon: Code2,        file: '/certificates/python-to-interact-with-os.webp' },
  { id: 7,  title: 'Intro to Front-End Development',                     issuer: 'Meta',            date: '2024', icon: Monitor,      file: '/certificates/intro-to-front-end.webp'      },
  { id: 8,  title: 'Databases and SQL for Data Science with Python',     issuer: 'IBM',             date: '2024', icon: Code2,        file: '/certificates/databases-sql.webp'           },
  { id: 9,  title: 'Generative AI: Prompt Engineering Basics',           issuer: 'IBM',             date: '2025', icon: BrainCircuit, file: '/certificates/prompt-eng-basics.webp'       },
  { id: 10, title: 'Generative AI: Introduction and Applications',       issuer: 'IBM',             date: '2025', icon: BrainCircuit, file: '/certificates/gen-ai-basics.webp'           },
  { id: 11, title: 'Introduction to Artificial Intelligence (AI)',         issuer: 'IBM',             date: '2025', icon: BrainCircuit, file: '/certificates/intro-to-gen-ai.webp'         },
  { id: 12, title: 'Deep Learning & Neural Networks',                    issuer: 'IBM',             date: '2025', icon: BrainCircuit, file: '/certificates/dl-basics.webp'               },
  { id: 13, title: 'Machine Learning in Python',                         issuer: 'IBM',             date: '2025', icon: BrainCircuit, file: '/certificates/ml-basics.webp'               },
  { id: 14, title: 'C Programming Bootcamp',                             issuer: 'Udemy',           date: '2025', icon: Code2,        file: '/certificates/c-programming.webp'            },
];

const ISSUER_COLOR: Record<string, string> = {
  'DeepLearning.AI': '#fb923c',
  Google:            '#60a5fa',
  Meta:              '#818cf8',
  IBM:               '#34d399',
  Udemy:             '#a78bfa',
};

const EMAIL = 'workwithronit.25@gmail.com';

const socials = [
  { label: 'Email', href: `mailto:${EMAIL}`, displayHref: EMAIL, Icon: Mail },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ronit-mexson/', displayHref: 'linkedin.com/in/ronit-mexson', Icon: LinkedinIcon },
  { label: 'GitHub', href: 'https://github.com/ronitmexson2924', displayHref: 'github.com/ronitmexson2924', Icon: GithubIcon },
];

// ─────────────────────────────────────────────────────────────────
// PORTFOLIO
// ─────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(0);
  const [previewCert, setPreviewCert] = useState<Cert | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const isModalOpen = previewCert !== null;

  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // Render the live preview once (desktop column OR mobile inline) so the
  // project iframe never loads twice.
  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 640px)');
    const update = () => setIsWide(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const stepCert = (dir: 1 | -1) =>
    setPreviewCert((cur) => {
      if (!cur) return cur;
      const idx = certifications.findIndex((c) => c.id === cur.id);
      return certifications[(idx + dir + certifications.length) % certifications.length];
    });

  const openCert = (cert: Cert, trigger: HTMLElement) => {
    lastFocusRef.current = trigger;
    setPreviewCert(cert);
  };

  const closeCert = () => {
    setPreviewCert(null);
    lastFocusRef.current?.focus();
  };

  // Certificate modal: keyboard control, scroll lock, focus management.
  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCloseRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewCert(null);
        lastFocusRef.current?.focus();
      } else if (e.key === 'ArrowRight') stepCert(1);
      else if (e.key === 'ArrowLeft') stepCert(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isModalOpen]);

  // Project tabs: arrow-key navigation per the WAI-ARIA tabs pattern.
  const onTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const last = projects.length - 1;
    const next =
      e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : e.key === 'ArrowRight' ? (activeProject === last ? 0 : activeProject + 1)
      : (activeProject === 0 ? last : activeProject - 1);
    setActiveProject(next);
    tabRefs.current[next]?.focus();
  };

  const proj = projects[activeProject];

  // ── Shared squared preview window content ─────────────────────────────────
  // Rendered inside a flex-column square container; used on both desktop
  // (right column) and mobile (inline, after tech tags).
  const previewWindowInner = (
    <>
      {/* Browser chrome bar */}
      <div
        style={{
          display:        'flex',
          alignItems:     'center',
          gap:             6,
          padding:        '7px 10px',
          borderBottom:   '1px solid rgba(255,255,255,0.09)',
          background:     'rgba(255,255,255,0.05)',
          flexShrink:      0,
        }}
      >
        {/* Traffic-light dots */}
        {['rgba(255,95,86,0.75)', 'rgba(255,189,68,0.75)', 'rgba(40,200,100,0.75)'].map((bg) => (
          <span
            key={bg}
            style={{ width: 8, height: 8, borderRadius: '50%', background: bg, display: 'block', flexShrink: 0 }}
          />
        ))}
        {/* Address bar */}
        <div
          style={{
            flex:          1,
            marginLeft:    4,
            background:    'rgba(255,255,255,0.07)',
            border:        '1px solid rgba(255,255,255,0.1)',
            borderRadius:   4,
            padding:       '3px 8px',
            overflow:      'hidden',
          }}
        >
          <span
            style={{
              fontSize:      9,
              color:         'rgba(255,255,255,0.62)',
              overflow:      'hidden',
              textOverflow:  'ellipsis',
              whiteSpace:    'nowrap',
              display:       'block',
            }}
          >
            {proj.live === '#' ? 'No live demo available' : proj.live.replace(/^https?:\/\//, '')}
          </span>
        </div>
        {proj.live !== '#' && (
          <a
            href={proj.live}
            target="_blank"
            rel="noopener noreferrer"
            title="Open in new tab"
            aria-label={`Open ${proj.title} in a new tab`}
            className="hover:text-white transition-colors"
            style={{ color: 'rgba(255,255,255,0.6)', flexShrink: 0, display: 'flex', alignItems: 'center' }}
          >
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Preview viewport — fills remaining square height */}
      {'preview' in proj && proj.preview ? (
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#0d0d0d' }}>
          <img
            src={proj.preview}
            alt={`Screenshot of ${proj.title}`}
            width={760}
            height={760}
            loading="lazy"
            decoding="async"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left' }}
          />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, background: 'linear-gradient(to top, #111, transparent)', pointerEvents: 'none' }} />
        </div>
      ) : proj.live !== '#' ? (
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#0d0d0d' }}>
          {/*
            The iframe is 200% × 200% of the container, then scaled 0.5 via
            transform so it fills the container exactly at half resolution.
            `position: absolute` + top/left:0 ensures the height percentage
            is relative to the positioned parent, not the flex item.
          */}
          <iframe
            key={proj.id}
            src={proj.live}
            title={`Preview — ${proj.title}`}
            loading="lazy"
            tabIndex={-1}
            aria-hidden="true"
            style={{
              position:        'absolute',
              top:              0,
              left:             0,
              width:           '200%',
              height:          '200%',
              border:          'none',
              transform:        'scale(0.5)',
              transformOrigin: 'top left',
              pointerEvents:   'none',
            }}
          />
          {/* Bottom fade */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, background: 'linear-gradient(to top, #111, transparent)', pointerEvents: 'none' }} />
          {/* Accent tint */}
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${proj.accent}18 0%, transparent 60%)`, pointerEvents: 'none' }} />
        </div>
      ) : (
        <div
          style={{
            flex:           1,
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            gap:             8,
            color:          'rgba(255,255,255,0.18)',
            background:     'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.015) 10px, rgba(255,255,255,0.015) 20px)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.5 }}>
            <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
          </svg>
          <span style={{ fontSize: 9, textTransform: 'uppercase', letterSpacing: '0.18em', fontWeight: 700 }}>
            No live demo
          </span>
        </div>
      )}
    </>
  );

  // Shared outer box styles for the squared window
  const squareBoxStyle: React.CSSProperties = {
    display:        'flex',
    flexDirection:  'column',
    borderRadius:    10,
    overflow:       'hidden',
    border:         '1px solid rgba(255,255,255,0.14)',
    boxShadow:      '0 16px 48px rgba(0,0,0,0.5)',
    background:     '#111',
    aspectRatio:    '1',   // makes the box perfectly square
  };

  return (
    <>
      <style>{`
        @keyframes projectEnter {
          from { opacity: 0; transform: translateY(10px); filter: blur(4px); }
          to   { opacity: 1; transform: translateY(0px); filter: blur(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes dialogIn {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
      <SiteNav />
      <FlowArt aria-label="Ronit Mexson — Portfolio">

        {/* ══════════════════════════════════════
            01 — HERO
        ══════════════════════════════════════ */}
        <FlowSection
          id="about"
          aria-label="Hero — About Ronit Mexson"
          style={{ backgroundColor: '#FD5201', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1a0800]">
            01 — About
          </p>

          <hr className="border-0 border-t border-black/15" />

          <div className="flex flex-col-reverse items-center gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-[4vw]">
            <div className="flex flex-col gap-6 w-full sm:max-w-[58%]">
              <div>
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[#1a0800] mb-4">
                  MERN Stack Developer &amp; AI Enthusiast
                </p>
                <h1
                  className="font-extrabold leading-[0.86] uppercase tracking-[-0.035em] text-[17vw] sm:text-[clamp(3rem,10vw,9.5rem)]"
                  style={{ wordBreak: 'break-word' }}
                >
                  Ronit<br />Mexson
                </h1>
              </div>

              <p
                className="leading-relaxed font-semibold text-[#1a0800]"
                style={{ fontSize: 'clamp(1rem, 1.35vw, 1.2rem)', maxWidth: '46ch' }}
              >
                CS student passionate about building production-grade software — from intelligent AI
                systems to scalable web platforms. Turning complex problems into elegant, working
                solutions.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#0a0a0a] text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-black/80 transition-colors focus-visible:outline-[#0a0a0a]"
                >
                  <Mail size={14} aria-hidden="true" /> Get in Touch
                </a>
                <a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                  className="group inline-flex items-center justify-center gap-2 border border-[#1a0800]/40 text-[#1a0800] text-xs font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-[#1a0800] hover:text-[#FD5201] hover:border-[#1a0800] transition-colors focus-visible:outline-[#0a0a0a]"
                >
                  View Projects
                  <ArrowDown size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
                </div>
                <div className="-ml-3 flex items-center gap-1 sm:ml-1">
                  {socials.filter((s) => s.label !== 'Email').map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center text-[#1a0800] hover:bg-[#1a0800] hover:text-[#FD5201] transition-colors focus-visible:outline-[#0a0a0a]"
                    >
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div
              className="relative shrink-0 group self-center hidden xs:block"
              style={{ width: 'clamp(140px, 22vw, 300px)' }}
            >
              <div
                className="absolute pointer-events-none transition-transform duration-500 group-hover:rotate-3 group-hover:translate-x-1 group-hover:-translate-y-1"
                style={{
                  inset: '-8px 8px 8px -8px',
                  border: '1px solid rgba(26,8,0,0.25)',
                  borderRadius: '16px',
                  zIndex: 0,
                }}
              />
              <div
                className="relative overflow-hidden transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_28px_56px_rgba(60,15,0,0.45)]"
                style={{
                  aspectRatio: '3/4',
                  border: '1px solid rgba(255,255,255,0.25)',
                  borderRadius: '16px',
                  boxShadow: '0 18px 40px rgba(60,15,0,0.35), 0 4px 12px rgba(60,15,0,0.25)',
                  zIndex: 1,
                  background: '#2a2a2a',
                }}
              >
                {heroImgFailed ? (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="font-bold tracking-tight text-white/25" style={{ fontSize: 'clamp(2rem,6vw,5rem)' }}>RM</span>
                  </div>
                ) : (
                  <img
                    src={heroImg}
                    alt="Ronit's sneakers on a concrete floor, shot from above"
                    width={960}
                    height={1280}
                    fetchPriority="high"
                    decoding="async"
                    className="block w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    onError={() => setHeroImgFailed(true)}
                  />
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.15) 40%, transparent 65%)' }}
                />
                {(['top-2.5 left-2.5 border-t border-l',
                   'top-2.5 right-2.5 border-t border-r',
                   'bottom-2.5 left-2.5 border-b border-l',
                   'bottom-2.5 right-2.5 border-b border-r'] as const).map(cls => (
                  <span
                    key={cls}
                    className={`absolute w-3.5 h-3.5 pointer-events-none ${cls}`}
                    style={{ borderColor: 'rgba(255,255,255,0.35)' }}
                  />
                ))}
                <div className="absolute bottom-3.5 left-0 right-0 flex justify-center pointer-events-none">
                  <div
                    className="flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5"
                    style={{
                      background: 'rgba(0,0,0,0.7)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '99px',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/85">
                      Full time Human Being
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <hr className="border-0 border-t border-black/15" />

          <dl className="m-0 grid grid-cols-3 gap-x-[6vw] gap-y-4 sm:flex sm:flex-wrap sm:gap-[5vw]">
            {[
              { val: `${projects.length}+`, lbl: 'Projects' },
              { val: `${certifications.length}+`, lbl: 'Certifications' },
              { val: '2028', lbl: 'Graduating' },
            ].map(({ val, lbl }) => (
              <div key={lbl} className="flex flex-col-reverse">
                <dt className="text-[10px] sm:text-[11px] uppercase tracking-widest font-bold text-[#1a0800] mt-1.5">{lbl}</dt>
                <dd className="m-0 font-extrabold leading-none tracking-tight tabular-nums" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}>{val}</dd>
              </div>
            ))}
          </dl>
        </FlowSection>

        {/* ══════════════════════════════════════
            02 — PROJECTS
            Desktop/tablet: left column (title, desc, tech, CTAs) +
                            right column (squared preview window)
            Mobile:         stacked — title → desc → tech → square
                            preview → CTAs
        ══════════════════════════════════════ */}
        <FlowSection
          id="projects"
          aria-label="Projects"
          style={{ backgroundColor: '#000', color: '#fff' }}
        >
          <div className="flex flex-col justify-between h-full flex-1 w-full gap-8 py-[2vh] sm:py-[4vh]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">02 — Projects</p>

            <hr className="border-0 border-t border-white/10" />

            {/* Tab bar */}
            <div
              role="tablist"
              aria-label="Projects"
              onKeyDown={onTabKeyDown}
              className="flex border-b border-white/10 overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:[mask-image:none]"
            >
            {projects.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                id={`project-tab-${p.id}`}
                role="tab"
                aria-selected={activeProject === i}
                aria-controls="project-panel"
                tabIndex={activeProject === i ? 0 : -1}
                onClick={() => setActiveProject(i)}
                style={activeProject === i ? { borderBottomColor: p.accent } : {}}
                className={[
                  'px-4 first:pl-0 sm:px-[2vw] sm:first:pl-0 py-4 text-sm sm:text-base lg:text-lg font-bold uppercase tracking-[0.14em] whitespace-nowrap',
                  'border-b-2 -mb-px transition-colors duration-200 focus-visible:-outline-offset-2',
                  activeProject === i
                    ? 'text-white'
                    : 'border-transparent text-white/50 hover:text-white/85',
                ].join(' ')}
              >
                {p.shortTitle}
              </button>
            ))}
          </div>

          {/* ── Main row: content left, preview right ───────────────────── */}
          <div
            key={proj.id}
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${proj.id}`}
            className="flex flex-col sm:flex-row sm:items-start sm:gap-8 lg:gap-12"
            style={{ animation: 'projectEnter 0.5s cubic-bezier(0.22, 1, 0.36, 1) both' }}
          >

            {/* Left column — grows to fill available width */}
            <div className="flex flex-col gap-5 flex-1 min-w-0">

              {/* Project header */}
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className="w-2.5 h-2.5 shrink-0"
                    style={{ backgroundColor: proj.accent }}
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 tabular-nums">
                    {String(proj.id).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                  </p>
                </div>
                <h2
                  className="font-bold leading-[0.88] uppercase tracking-tight"
                  style={{ fontSize: 'clamp(2.75rem, 7.5vw, 8rem)', wordBreak: 'break-word', lineHeight: '0.9' }}
                >
                  {proj.title}
                </h2>
              </div>

              {/* Description */}
              <p
                className="leading-relaxed text-white/70"
                style={{ fontSize: 'clamp(1.05rem, 1.5vw, 1.4rem)', maxWidth: '52ch', lineHeight: '1.6' }}
              >
                {proj.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {proj.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3 py-1.5 border border-white/20 text-white/80"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* ── Mobile-only squared preview (below tech tags) ────────── */}
              {!isWide && (
                <div style={{ maxWidth: 320 }}>
                  <div style={{ ...squareBoxStyle, boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                    {previewWindowInner}
                  </div>
                </div>
              )}

              {/* CTA links */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={proj.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white text-black text-xs font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-white/85 transition-colors w-full sm:w-auto focus-visible:outline-white"
                >
                  <ExternalLink size={14} aria-hidden="true" /> Live Demo
                  <span className="sr-only">: {proj.title} (opens in a new tab)</span>
                </a>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 hover:bg-white/10 hover:border-white/60 transition-colors w-full sm:w-auto focus-visible:outline-white"
                >
                  <GithubIcon size={14} /> Code
                  <span className="sr-only">: {proj.title} on GitHub (opens in a new tab)</span>
                </a>
              </div>
            </div>

            {/* ── Desktop / tablet squared preview (right column) ─────────── */}
            {isWide && (
              <div
                className="shrink-0 self-start"
                style={{ width: 'clamp(220px, 26vw, 380px)' }}
              >
                <div style={squareBoxStyle}>
                  {previewWindowInner}
                </div>
              </div>
            )}

          </div>
          </div>
        </FlowSection>

        {/* ══════════════════════════════════════
            03 — SKILLS  (see SkillsSection.tsx)
        ══════════════════════════════════════ */}
        <FlowSection
          id="skills"
          aria-label="Skills"
          style={{ backgroundColor: '#F5F0E6', color: '#1a1a1a' }}
        >
          <SkillsSection />
        </FlowSection>

        {/* ══════════════════════════════════════
            04 — CERTIFICATIONS
        ══════════════════════════════════════ */}
        <FlowSection
          id="certifications"
          aria-label="Certifications"
          style={{ backgroundColor: '#1A3DE8', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">04 — Certifications</p>

          <hr className="border-0 border-t border-white/20" />

          <h2
            className="font-bold leading-[0.88] uppercase tracking-tight"
            style={{ fontSize: 'clamp(2rem, 7vw, 6rem)' }}
          >
            {certifications.length} Certifications<br />&amp; Counting
          </h2>

          <hr className="border-0 border-t border-white/20" />

          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert) => {
              const Icon = cert.icon;
              return (
                <li key={cert.id} className="flex">
                  <button
                    type="button"
                    onClick={(e) => openCert(cert, e.currentTarget)}
                    aria-label={`Preview certificate: ${cert.title}, ${cert.issuer}, ${cert.date}`}
                    className="group flex w-full flex-col gap-2 border border-white/20 p-3 text-left transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/[0.12] focus-visible:outline-white sm:p-4"
                    style={{ background: 'rgba(255,255,255,0.06)' }}
                  >
                    <span className="flex w-full items-center justify-between gap-1">
                      <Icon size={14} aria-hidden="true" className="shrink-0 text-white/80" />
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0"
                          style={{ background: ISSUER_COLOR[cert.issuer] ?? 'rgba(255,255,255,0.6)' }}
                        />
                        {cert.issuer}
                      </span>
                    </span>
                    <span
                      className="text-[13px] font-bold leading-snug text-white"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {cert.title}
                    </span>
                    <span className="mt-auto flex w-full items-center justify-between pt-1">
                      <span className="text-[11px] font-semibold tabular-nums text-white/75">{cert.date}</span>
                      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/85 transition-colors group-hover:text-white">
                        <Eye size={11} aria-hidden="true" /> Preview
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </FlowSection>

        {/* ══════════════════════════════════════
            05 — CONTACT
        ══════════════════════════════════════ */}
        <FlowSection
          id="contact"
          aria-label="Contact"
          style={{ backgroundColor: '#000', color: '#fff' }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
            05 — Let's Connect
          </p>

          <hr className="border-0 border-t border-white/10" />

          <h2
            className="font-bold leading-[0.85] uppercase tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 10vw, 11rem)', wordBreak: 'break-word' }}
          >
            Let's<br />Build<br />Something
          </h2>

          <hr className="border-0 border-t border-white/10" />

          <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:gap-[4vw] sm:items-start">
            <div className="flex-1 min-w-[200px] flex flex-col gap-5">
              <p
                className="leading-relaxed text-white/70"
                style={{ fontSize: 'clamp(1rem, 1.3vw, 1.15rem)', maxWidth: '46ch' }}
              >
                Open to freelance work, full-time roles, and creative collaborations. Whether you
                have a project in mind or just want to say hi — drop me a message.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-2 font-bold tracking-tight text-white underline decoration-white/25 decoration-1 underline-offset-[0.22em] transition-colors hover:decoration-[#FD5201] focus-visible:outline-white break-all sm:break-normal"
                  style={{ fontSize: 'clamp(1.15rem, 2.4vw, 2.1rem)' }}
                >
                  {EMAIL}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-[0.8em] w-[0.8em] shrink-0 text-[#FD5201] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white/75 hover:border-white/60 hover:text-white transition-colors focus-visible:outline-white"
                >
                  {copied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
                  <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {socials.filter((s) => s.label !== 'Email').map(({ label, href, displayHref, Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 group w-fit focus-visible:outline-white"
                    >
                      <span className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-colors shrink-0">
                        <Icon size={15} />
                      </span>
                      <span className="text-sm text-white/70 group-hover:text-white transition-colors break-all">
                        <span className="sr-only">{label}: </span>{displayHref}
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full sm:min-w-[200px] sm:w-auto">
              <div className="border border-white/10 p-4 sm:p-5">
                <p className="text-[10px] uppercase tracking-widest text-white/60 mb-2">Location</p>
                <p className="text-sm font-bold">Vellore, Tamil Nadu, India</p>
              </div>
              <div className="border border-white/10 p-4 sm:p-5">
                <p className="text-[10px] uppercase tracking-widest text-white/60 mb-2">Status</p>
                <p className="text-sm font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
                  Open to opportunities
                </p>
              </div>
            </div>
          </div>

          <hr className="border-0 border-t border-white/10" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[10px] uppercase tracking-widest text-white/55">
              © {new Date().getFullYear()} Ronit Mexson
            </p>
            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
              className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-colors focus-visible:outline-white"
            >
              Back to top
              <ArrowUp size={12} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </FlowSection>

      </FlowArt>

      {/* ══════════════════════════════════════
          CERTIFICATE PREVIEW MODAL
      ══════════════════════════════════════ */}
      {previewCert && (() => {
        const idx = certifications.findIndex((c) => c.id === previewCert.id);
        return (
        <div
          className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-[4vw]"
          style={{ background: 'rgba(0,0,0,0.9)', animation: 'fadeIn 0.2s ease-out both' }}
          onClick={closeCert}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-dialog-title"
            className="relative w-full sm:max-w-3xl flex flex-col"
            style={{
              background: '#0c1220',
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
              maxHeight: '95dvh',
              overflowY: 'auto',
              animation: 'dialogIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
            }}
            onClick={e => e.stopPropagation()}
          >
            <div
              className="h-[2px] w-full shrink-0 transition-colors duration-300"
              style={{ background: ISSUER_COLOR[previewCert.issuer] ?? 'rgba(255,255,255,0.2)' }}
            />

            <div className="flex items-start justify-between gap-6 px-5 sm:px-7 py-5 border-b border-white/[0.08]">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-bold uppercase tracking-[0.2em] px-2 py-0.5 border"
                    style={{ borderColor: 'rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.75)' }}
                  >
                    {previewCert.issuer}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-white/60 tabular-nums">· {previewCert.date}</span>
                </div>
                <h3 id="cert-dialog-title" className="text-base font-bold text-white leading-snug max-w-[40ch]">
                  {previewCert.title}
                </h3>
              </div>

              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeCert}
                aria-label="Close preview"
                className="shrink-0 mt-0.5 w-9 h-9 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/50 hover:bg-white/5 transition-colors duration-150 focus-visible:outline-white"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div
              className="relative w-full flex items-center justify-center overflow-hidden bg-white/[0.02]"
              style={{ aspectRatio: '1.3 / 1', maxHeight: '62dvh' }}
            >
              {[
                'top-3 left-3 border-t border-l',
                'top-3 right-3 border-t border-r',
                'bottom-3 left-3 border-b border-l',
                'bottom-3 right-3 border-b border-r',
              ].map(cls => (
                <span key={cls} className={`absolute w-4 h-4 pointer-events-none ${cls}`} style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
              ))}
              <img
                key={previewCert.id}
                src={previewCert.file}
                alt={`Certificate: ${previewCert.title}, issued by ${previewCert.issuer}`}
                className="h-full w-full object-contain p-4 sm:p-6"
                style={{ animation: 'fadeIn 0.25s ease-out both' }}
                onError={e => { e.currentTarget.style.visibility = 'hidden'; }}
              />
            </div>

            <div
              className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-t border-white/[0.08]"
              style={{ background: 'rgba(255,255,255,0.015)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-bold tabular-nums text-white/70 shrink-0">
                  {String(idx + 1).padStart(2, '0')} / {String(certifications.length).padStart(2, '0')}
                </span>
                <div className="hidden sm:flex items-center">
                  {certifications.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setPreviewCert(c)}
                      aria-label={`View ${c.title}`}
                      aria-current={previewCert.id === c.id ? 'true' : undefined}
                      className="flex h-6 items-center px-[3px] focus-visible:outline-white"
                    >
                      <span
                        className="block transition-all duration-200"
                        style={{
                          width: previewCert.id === c.id ? 20 : 6,
                          height: 3,
                          borderRadius: 2,
                          background: previewCert.id === c.id ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.25)',
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewCert.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-1 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors focus-visible:outline-white"
                >
                  Full size <ExternalLink size={11} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => stepCert(-1)}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors duration-150 focus-visible:outline-white"
                  aria-label="Previous certificate"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepCert(1)}
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-white/40 hover:bg-white/5 transition-colors duration-150 focus-visible:outline-white"
                  aria-label="Next certificate"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
    </>
  );
}

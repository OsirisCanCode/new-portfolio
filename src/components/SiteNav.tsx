import { useEffect, useState } from 'react';
import { NAV_ITEMS, getSection, scrollToSection, sectionTop } from '../lib/scroll';

export default function SiteNav() {
  const [active, setActive] = useState<string>('about');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.4;
      let current = 'about';
      for (const id of ['about', ...NAV_ITEMS.map((n) => n.id)]) {
        const el = getSection(id);
        if (el && sectionTop(el) <= probe) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Honour a deep link like ronitmexson.xyz/#skills once GSAP has laid out the pins.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id || !getSection(id)) return;
    const jump = () => {
      const el = getSection(id);
      if (el) window.scrollTo({ top: sectionTop(el), behavior: 'auto' });
    };
    const t = window.setTimeout(jump, 300);
    window.addEventListener('load', jump, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', jump);
    };
  }, []);

  // Typed or back/forward hash changes within the page.
  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1)) || 'about';
      if (getSection(id)) scrollToSection(id);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[100] -translate-x-1/2 sm:bottom-auto sm:left-auto sm:right-5 sm:top-5 sm:translate-x-0"
    >
      <ul className="m-0 flex list-none items-center gap-0.5 rounded-full border border-white/15 bg-[#0a0a0a]/90 p-1 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <li>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full focus-visible:outline-white"
          >
            <img src="/favicon.png" alt="" width={32} height={32} className="h-full w-full object-cover" />
          </a>
        </li>
        {NAV_ITEMS.map(({ id, label, short }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(id);
                }}
                className={[
                  'block rounded-full px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 lg:px-3.5 lg:text-xs',
                  'focus-visible:outline-white',
                  isActive ? 'bg-white text-black' : 'text-white/70 hover:text-white',
                ].join(' ')}
              >
                <span className="lg:hidden">{short}</span>
                <span className="hidden lg:inline">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

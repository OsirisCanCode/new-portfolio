export const NAV_ITEMS = [
  { id: 'projects', label: 'Work', short: 'Work' },
  { id: 'skills', label: 'Skills', short: 'Skills' },
  { id: 'certifications', label: 'Certifications', short: 'Certs' },
  { id: 'contact', label: 'Contact', short: 'Contact' },
] as const;

/**
 * Sections that GSAP pins get wrapped in a `.pin-spacer`. The spacer keeps the
 * section's natural position in the document, so measure that instead of the
 * (possibly position:fixed) section itself.
 */
export function sectionTop(el: HTMLElement): number {
  const parent = el.parentElement;
  const anchor = parent && parent.classList.contains('pin-spacer') ? parent : el;
  return anchor.getBoundingClientRect().top + window.scrollY;
}

export function getSection(id: string): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[data-section="${CSS.escape(id)}"]`);
}

export function scrollToSection(id: string) {
  const el = getSection(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: sectionTop(el), behavior: reduce ? 'auto' : 'smooth' });
  history.replaceState(null, '', id === 'about' ? location.pathname : `#${id}`);
}

import { useEffect, useState } from 'react';

export interface ScrollState {
  progress: number;
  scrollY: number;
  activeSection: string;
}

const SECTION_IDS = [
  'hero',
  'about',
  'expertise',
  'experience',
  'projects',
  'education',
  'certifications',
  'beyond-code',
  'resumes',
  'contact',
];

export function useScrollProgress(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    progress: 0,
    scrollY: 0,
    activeSection: 'hero',
  });

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      const viewportMid = scrollY + window.innerHeight * 0.35;
      let current = 'hero';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (viewportMid >= top) {
          current = id;
        }
      }

      setState((prev) => {
        if (
          Math.abs(prev.progress - progress) < 0.002 &&
          Math.abs(prev.scrollY - scrollY) < 2 &&
          prev.activeSection === current
        ) {
          return prev;
        }
        return { progress, scrollY, activeSection: current };
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return state;
}

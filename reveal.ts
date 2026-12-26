import { useEffect } from 'react';

const TARGETS = ['about', 'skills', 'projects', 'github', 'experience', 'education']
  .flatMap(id => [`#${id} .card`, `#${id} .block`]).join(',');

// Reveals each card as it enters the viewport. Also picks up cards that load later (GitHub).
export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const delay = Math.min(i * 90, 450);
        el.style.transitionDelay = `${delay}ms`;
        el.classList.remove('wait');
        el.classList.add('in');
        // Clear the delay afterwards so hover responds immediately.
        timers.push(window.setTimeout(() => { el.style.transitionDelay = ''; }, delay + 700));
      });
    }, { threshold: 0.12 });
    const scan = () => document.querySelectorAll(TARGETS).forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      el.classList.add('wait');
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.querySelector('main')!, { childList: true, subtree: true });
    return () => {
      io.disconnect(); mo.disconnect(); timers.forEach(clearTimeout);
      document.querySelectorAll('.wait').forEach(el => el.classList.remove('wait'));
    };
  }, []);
}

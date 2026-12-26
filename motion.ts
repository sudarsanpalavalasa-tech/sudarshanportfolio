import { useEffect } from 'react';

// Pointer glow and tilt for cards. Delegated, so it also covers cards rendered later.
export function useCardMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    let last: HTMLElement | null = null;
    const reset = () => { last?.style.removeProperty('--rx'); last?.style.removeProperty('--ry'); };
    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest<HTMLElement>('.card:not(.form)');
      if (card !== last) reset();
      last = card;
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
      card.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
    };
    addEventListener('pointermove', move);
    return () => { removeEventListener('pointermove', move); reset(); };
  }, []);
}

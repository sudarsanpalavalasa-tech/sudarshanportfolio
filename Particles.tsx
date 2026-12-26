import { useEffect, useRef } from 'react';

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, frame = 0;
    let dots: { x: number; y: number; vx: number; vy: number }[] = [];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      dots.forEach((d, i) => {
        if (!still) {
          d.x += d.vx; d.y += d.vy;
          if (d.x < 0 || d.x > w) d.vx *= -1;
          if (d.y < 0 || d.y > h) d.vy *= -1;
        }
        ctx.fillStyle = '#ff6238';
        ctx.beginPath(); ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2); ctx.fill();
        // Link each dot to later dots and to the pointer.
        for (const o of [...dots.slice(i + 1), mouse]) {
          const dist = Math.hypot(d.x - o.x, d.y - o.y);
          if (dist > 130) continue;
          ctx.strokeStyle = `rgba(255,138,92,${0.45 * (1 - dist / 130)})`;
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke();
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      cancelAnimationFrame(frame);
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      // Density scales with area, capped to keep the O(n²) linking cheap.
      dots = Array.from({ length: Math.min(90, Math.floor((w * h) / 14000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      }));
      draw();
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };

    resize();
    addEventListener('resize', resize);
    addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

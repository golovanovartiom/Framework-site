import { useEffect, useRef, useState } from 'react';

// Число, которое плавно «набегает», когда попадает на экран
export default function Counter({ value, decimals }) {
  const ref = useRef(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);

  return <span ref={ref}>{n.toFixed(decimals).replace('.', ',')}</span>;
}

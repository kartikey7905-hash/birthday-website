import { useEffect, useRef } from 'react';
import { config } from '../data/config.js';

// Dots fly together to form `text`; they morph when the text changes.
export default function ParticleText({ text }) {
  const canvasRef = useRef(null);
  const particles = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let frame;

    const build = () => {
      const w = (canvas.width = window.innerWidth);
      const h = (canvas.height = window.innerHeight);
      let size = Math.min(w * 0.35, h * 0.35, 240);
      const font = () => `700 ${size}px Montserrat, sans-serif`;
      ctx.font = font();
      size *= Math.min(1, (w * 0.88) / ctx.measureText(text).width);
      ctx.font = font();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(text, w / 2, h / 2);

      const { data } = ctx.getImageData(0, 0, w, h);
      const gap = Math.max(3, Math.round(size / 45));
      const targets = [];
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap)
          if (data[(y * w + x) * 4 + 3] > 128) targets.push({ x, y });

      particles.current = targets.map((t, i) => {
        const old = particles.current[i];
        return { x: old?.x ?? Math.random() * w, y: old?.y ?? Math.random() * h, tx: t.x, ty: t.y, r: gap * 0.55 };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = config.colors.softPink;
      for (const p of particles.current) {
        p.x += (p.tx - p.x) * 0.12;
        p.y += (p.ty - p.y) * 0.12;
        ctx.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6);
      }
      frame = requestAnimationFrame(draw);
    };

    // Wait for the web font so the first word is sampled correctly
    let cancelled = false;
    document.fonts.load('700 100px Montserrat').finally(() => {
      if (cancelled) return;
      build();
      draw();
    });
    window.addEventListener('resize', build);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', build);
    };
  }, [text]);

  return <canvas ref={canvasRef} className="particles" role="img" aria-label={text} />;
}

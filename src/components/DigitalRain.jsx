import { useEffect, useRef } from 'react';
import { config } from '../data/config.js';

const CELL = 12;

export default function DigitalRain() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let drops = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drops = Array.from({ length: Math.ceil(canvas.width / CELL) }, () => -Math.random() * 30);
    };
    resize();
    window.addEventListener('resize', resize);

    const timer = setInterval(() => {
      // Fade earlier frames to transparent so trails dissolve
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.07)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = config.colors.pink;
      ctx.font = `bold ${CELL}px monospace`;
      drops.forEach((y, x) => {
        const char = config.rainText[Math.floor(Math.random() * config.rainText.length)];
        ctx.fillText(char, x * CELL, y * CELL);
        const gone = y * CELL > canvas.height && Math.random() > 0.95;
        drops[x] = gone ? 0 : y + 1;
      });
    }, 50);

    return () => {
      clearInterval(timer);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="rain" aria-hidden="true" />;
}

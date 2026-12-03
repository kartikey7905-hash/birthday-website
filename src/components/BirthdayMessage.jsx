import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config.js';

const CANDY = ['#ffd93d', '#ff8a3d', '#ff5d8f', '#6fd6ff', '#8ee06b'];

// Starry greeting with candle-topped letters
export function BirthdayGreeting({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, config.timing.greeting);
    return () => clearTimeout(timer);
  }, [onDone]);

  let n = 0;
  return (
    <motion.div className="center" initial={{ scale: 0.2 }} animate={{ scale: 1 }} transition={{ type: 'spring', bounce: 0.5 }}>
      <h1 className="candles" aria-label={config.greeting}>
        {config.greeting.split(' ').map((word) => (
          <span key={word} className="word" aria-hidden="true">
            {[...word].map((letter) => {
              const i = n++;
              return (
                <span key={i} className="candle" style={{ color: CANDY[i % CANDY.length], animationDelay: `${i * 0.08}s` }}>
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </h1>
      <div className="cake" aria-hidden="true">🎂</div>
    </motion.div>
  );
}

// Cream message card with a typewriter effect
export default function BirthdayMessage({ text }) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    setLength(0);
    const timer = setInterval(() => setLength((l) => Math.min(l + 1, text.length)), 55);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <motion.div className="message" initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
      <span className="sticker" aria-hidden="true">💕</span>
      <p className="script" aria-label={text}>{text.slice(0, length)}</p>
    </motion.div>
  );
}

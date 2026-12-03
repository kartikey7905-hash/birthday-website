import { useEffect, useState } from 'react';
import { config } from '../data/config.js';
import ParticleText from './ParticleText.jsx';

// 3 · 2 · 1 over the digital rain
export default function Countdown({ onDone }) {
  const [count, setCount] = useState(config.countFrom);

  useEffect(() => {
    const timer = setTimeout(
      () => (count > 1 ? setCount(count - 1) : onDone()),
      config.timing.count
    );
    return () => clearTimeout(timer);
  }, [count, onDone]);

  return <ParticleText text={String(count)} />;
}

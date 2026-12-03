import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config.js';
import { herPhoto } from '../data/photos.js';
import Countdown from './Countdown.jsx';
import DigitalRain from './DigitalRain.jsx';
import ParticleText from './ParticleText.jsx';
import Photo from './Photo.jsx';

const words = [...config.greeting.split(' ').map(titleCase), config.name];

function titleCase(word) {
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

// loading → countdown → words → her photo (in the spot the old heart used)
export default function IntroAnimation({ onDone }) {
  const [step, setStep] = useState('loading');
  const [index, setIndex] = useState(0);
  const showWords = useCallback(() => setStep('words'), []);

  useEffect(() => {
    if (step === 'countdown') return;
    const delay =
      step === 'loading' ? config.timing.loading : step === 'photo' ? config.timing.photo : config.timing.word;
    const timer = setTimeout(() => {
      if (step === 'loading') setStep('countdown');
      else if (step === 'photo') onDone();
      else if (index < words.length - 1) setIndex(index + 1);
      else setStep('photo');
    }, delay);
    return () => clearTimeout(timer);
  }, [step, index, onDone]);

  if (step === 'loading') {
    return (
      <div className="center">
        <div className="spinner" />
        <h1 className="script">{config.loadingTitle}</h1>
        <p className="script small">{config.loadingSubtitle}</p>
      </div>
    );
  }

  return (
    <>
      <DigitalRain />
      {step === 'countdown' && <Countdown onDone={showWords} />}
      {step === 'words' && <ParticleText text={words[index]} />}
      {step === 'photo' && (
        <div className="center rain-photo-wrap">
          <motion.div
            className="rain-photo"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <Photo photo={herPhoto} />
          </motion.div>
        </div>
      )}
    </>
  );
}

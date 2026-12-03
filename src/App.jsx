import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { config } from './data/config.js';
import StarryBackground from './components/StarryBackground.jsx';
import LockScreen from './components/LockScreen.jsx';
import IntroAnimation from './components/IntroAnimation.jsx';
import { BirthdayGreeting } from './components/BirthdayMessage.jsx';
import PhotoGallery from './components/PhotoGallery.jsx';
import SquarePhotoAnimation from './components/SquarePhotoAnimation.jsx';
import PreviewAccess from './components/PreviewAccess.jsx';

const theme = {
  '--bg': config.colors.background,
  '--pink': config.colors.pink,
  '--soft-pink': config.colors.softPink,
  '--paper': config.colors.paper,
  '--ink': config.colors.ink,
};

export default function App() {
  const [scene, setScene] = useState('locked');
  const audio = useRef(null);

  useEffect(() => {
    Object.entries(theme).forEach(([k, v]) => document.documentElement.style.setProperty(k, v));
  }, []);

  const showIntro = useCallback(() => setScene('intro'), []);
  const showGreeting = useCallback(() => setScene('greeting'), []);
  const showGallery = useCallback(() => setScene('gallery'), []);
  const showFinal = useCallback(() => setScene('final'), []);

  const scenes = {
    locked: <LockScreen onOpen={showIntro} />,
    intro: <IntroAnimation onDone={showGreeting} />,
    greeting: <BirthdayGreeting onDone={showGallery} />,
    gallery: <PhotoGallery onDone={showFinal} />,
    final: <SquarePhotoAnimation onReplay={showIntro} />,
  };

  // Browsers only allow sound after a tap, so music starts on the first one
  const startMusic = () => audio.current?.play().catch(() => {});

  return (
    <MotionConfig reducedMotion="user">
      <main className="app" onPointerDown={startMusic}>
        <StarryBackground />
        <AnimatePresence mode="wait">
          <motion.section key={scene} className="scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {scenes[scene]}
          </motion.section>
        </AnimatePresence>
        {scene === 'locked' && <PreviewAccess onGranted={showFinal} />}
        {config.music && <audio ref={audio} src={config.music} loop />}
      </main>
    </MotionConfig>
  );
}

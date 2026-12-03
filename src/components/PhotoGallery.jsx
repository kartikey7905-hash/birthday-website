import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { config } from '../data/config.js';
import { pages } from '../data/photos.js';
import BirthdayMessage from './BirthdayMessage.jsx';
import Photo from './Photo.jsx';

const flip = {
  initial: { rotateY: 90, opacity: 0 },
  animate: { rotateY: 0, opacity: 1 },
  exit: { rotateY: -90, opacity: 0 },
  transition: { duration: 0.5 },
};

// -1 = front cover, 0..n-1 = pages, n = back cover
export default function PhotoGallery({ onDone }) {
  const [page, setPage] = useState(-1);
  const isCover = page < 0 || page >= pages.length;

  const next = () => (page >= pages.length ? onDone() : setPage(page + 1));

  return (
    <div className="gallery">
      <div className="message-slot">
        {!isCover && <BirthdayMessage text={pages[page].message} />}
      </div>

      <button type="button" className="book" onClick={next} aria-label={isCover ? config.openHint : config.nextHint}>
        <AnimatePresence mode="wait">
          <motion.div key={page} className={isCover ? 'cover' : 'spread'} {...flip}>
            {isCover ? (
              <span className="cover-heart">♥</span>
            ) : (
              pages[page].photos.map((photo) => <Photo key={photo.src} photo={photo} />)
            )}
          </motion.div>
        </AnimatePresence>
      </button>

      <p className="hint">{page < 0 ? config.openHint : config.nextHint}</p>
    </div>
  );
}

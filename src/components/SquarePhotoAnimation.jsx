import { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/config.js';
import { finalPhotos } from '../data/photos.js';
import Photo from './Photo.jsx';
import PhotoLightbox from './PhotoLightbox.jsx';

// Nested-square build, like the reference video (a square spiral drawn inward).
//
// The big square is 100 x 100 units. Each ring is a "pinwheel" of 4 strips, built
// in drawing order: top (→), right (↓), bottom (←), left (↑). A pinwheel tiles a
// square ring with no gaps and no overlap. Each strip is cut into rectangular
// photo cards, then the next, smaller ring is built inside, and the last photo
// fills the centre so there is never a hole.
//
// RING_THICKNESS shrinks inward so the cards get smaller too. Whatever is left in
// the middle after the rings is filled by one photo. Edit it to add/remove rings.
const RING_THICKNESS = [18, 14, 11];
const CARD_RATIO = 1.35; // target length : thickness of one card
const GAP = 0.35; // breathing room around each card, in units (keeps glow borders apart)
const CARD_DELAY = 0.14; // seconds between cards
const RING_PAUSE = 0.25; // extra pause before each new inner ring starts

function buildLayout() {
  const cards = [];
  let offset = 0;
  let size = 100;
  let time = 0;

  RING_THICKNESS.forEach((t) => {
    const length = size - t;
    const count = Math.max(1, Math.round(length / (t * CARD_RATIO)));
    const step = length / count;
    const strips = [
      // [x, y of first card, dx, dy, card width, card height, direction the pen travels]
      [offset, offset, step, 0, step, t, [-1, 0]],
      [offset + size - t, offset, 0, step, t, step, [0, -1]],
      [offset + size - step, offset + size - t, -step, 0, step, t, [1, 0]],
      [offset, offset + size - step, 0, -step, t, step, [0, 1]],
    ];
    strips.forEach(([x, y, dx, dy, w, h, from]) => {
      for (let i = 0; i < count; i++) {
        cards.push({ x: x + dx * i, y: y + dy * i, w, h, from, delay: time });
        time += CARD_DELAY;
      }
    });
    time += RING_PAUSE;
    offset += t;
    size -= 2 * t;
  });

  // The centre: one last photo fills whatever square is left
  cards.push({ x: offset, y: offset, w: size, h: size, from: [0, 0], delay: time, center: true });
  return cards;
}

export default function SquarePhotoAnimation({ onReplay }) {
  const cards = useMemo(buildLayout, []);
  // Index into finalPhotos (the single photo list), or null when closed
  const [openIndex, setOpenIndex] = useState(null);
  const close = useCallback(() => setOpenIndex(null), []);

  return (
    <div className="center">
      <div className="nested">
        {cards.map((card, i) => {
          const photoIndex = i % finalPhotos.length;
          const photo = finalPhotos[photoIndex];
          return (
            <div
              key={i}
              className="nest-slot"
              style={{
                left: `${card.x + GAP}%`,
                top: `${card.y + GAP}%`,
                width: `${card.w - GAP * 2}%`,
                height: `${card.h - GAP * 2}%`,
              }}
            >
              <motion.div
                className={`tile${card.center ? ' tile-center' : ''}`}
                // Each card slides in from where the pen "arrives" from, along the spiral
                initial={{ opacity: 0, scale: card.center ? 0 : 0.7, x: `${card.from[0] * 70}%`, y: `${card.from[1] * 70}%` }}
                animate={{ opacity: 1, scale: 1, x: '0%', y: '0%' }}
                transition={{
                  delay: card.delay,
                  type: 'spring',
                  stiffness: card.center ? 120 : 170,
                  damping: card.center ? 14 : 20,
                }}
              >
                <button
                  type="button"
                  className="tile-button"
                  aria-label={`Open ${photo.alt}`}
                  onClick={() => setOpenIndex(photoIndex)}
                >
                  <Photo photo={photo} />
                </button>
              </motion.div>
            </div>
          );
        })}
      </div>
      <button type="button" className="replay" onClick={onReplay}>{config.replayLabel}</button>
      <PhotoLightbox
        photos={finalPhotos}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={close}
      />
    </div>
  );
}

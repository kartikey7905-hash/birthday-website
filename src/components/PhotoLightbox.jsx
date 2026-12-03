import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

function FullPhoto({ photo }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="lightbox-image lightbox-placeholder" role="img" aria-label={photo.alt}>
        {photo.src.split('/').pop()}
      </div>
    );
  }
  return (
    <img
      className="lightbox-image"
      src={photo.src}
      alt={photo.alt}
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

export default function PhotoLightbox({ photos, index, onIndexChange, onClose }) {
  const isOpen = index !== null;
  const closeRef = useRef(null);
  const touchStart = useRef(null);
  const total = photos.length;

  const go = (step) => onIndexChange((index + step + total) % total);

  // Keyboard: Escape closes, arrows navigate
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onIndexChange((index - 1 + total) % total);
      else if (e.key === 'ArrowRight') onIndexChange((index + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, index, total, onClose, onIndexChange]);

  // Lock background scroll while open, and return focus afterwards
  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const { overflow } = document.body;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  const onTouchStart = (e) => { touchStart.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStart.current === null || total < 2) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  const photo = isOpen ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lightbox"
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeRef}
            type="button"
            className="lightbox-btn lightbox-close"
            aria-label="Close preview"
            onClick={(e) => { e.stopPropagation(); onClose(); }}
          >
            ✕
          </button>

          {total > 1 && (
            <button
              type="button"
              className="lightbox-btn lightbox-nav lightbox-prev"
              aria-label="Previous photo"
              onClick={(e) => { e.stopPropagation(); go(-1); }}
            >
              ‹
            </button>
          )}

          <motion.figure
            className="lightbox-frame"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* key remounts the image so each photo gets a fresh fade and error state */}
            <motion.div
              key={photo.src}
              className="lightbox-slide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              <FullPhoto photo={photo} />
            </motion.div>
            {total > 1 && <figcaption className="lightbox-count">{index + 1} / {total}</figcaption>}
          </motion.figure>

          {total > 1 && (
            <button
              type="button"
              className="lightbox-btn lightbox-nav lightbox-next"
              aria-label="Next photo"
              onClick={(e) => { e.stopPropagation(); go(1); }}
            >
              ›
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

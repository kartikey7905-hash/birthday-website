import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { config } from '../data/config.js';

// Corner button + password prompt. A correct password skips the countdown
// and jumps straight to the photo preview scene.
export default function PreviewAccess({ onGranted }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const close = () => { setOpen(false); setValue(''); setError(''); };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    if (value === config.previewPassword) {
      close();
      onGranted();
    } else {
      setError('Wrong password, try again');
      setValue('');
    }
  };

  return (
    <>
      <button type="button" className="preview-btn" onClick={() => setOpen(true)}>🔒 Preview</button>
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="preview-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            >
              <motion.form
                className="preview-card"
                role="dialog"
                aria-label="Enter password"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                onSubmit={submit}
              >
                <h2 className="script">Enter password</h2>
                <input
                  type="password"
                  autoFocus
                  autoComplete="off"
                  placeholder="Password"
                  aria-label="Password"
                  value={value}
                  onChange={(e) => { setValue(e.target.value); setError(''); }}
                />
                <p className="preview-error" role="alert">{error}</p>
                <div className="preview-actions">
                  <button type="button" onClick={close}>Cancel</button>
                  <button type="submit" className="primary">Unlock</button>
                </div>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

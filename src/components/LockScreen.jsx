import { useEffect, useState } from 'react';
import { config } from '../data/config.js';

// Midnight at the start of the birthday, in the configured timezone.
// NaN when the date is missing or badly formatted, which keeps the site locked.
const target = config.birthdayDate
  ? Date.parse(`${config.birthdayDate}T00:00:00${config.timezoneOffset}`)
  : NaN;

export default function LockScreen({ onOpen }) {
  const [now, setNow] = useState(Date.now);
  const unlocked = now >= target;

  // Reads the real clock on every tick, so refreshes and sleeping tabs stay accurate
  useEffect(() => {
    if (unlocked || Number.isNaN(target)) return;
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, [unlocked]);

  // Round up so 00:00:00 appears exactly when the button unlocks
  const left = Math.max(0, Math.ceil((target - now) / 1000)) || 0;
  const parts = {
    days: Math.floor(left / 86400),
    hours: Math.floor(left / 3600) % 24,
    mins: Math.floor(left / 60) % 60,
    secs: left % 60,
  };

  return (
    <div className="center">
      <h1 className="script">{unlocked ? config.unlockedTitle : config.lockedTitle}</h1>
      <div className="timer" role="timer">
        {Object.entries(parts).map(([label, value]) => (
          <div key={label}>
            <strong>{Number.isNaN(target) ? '--' : String(value).padStart(2, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <button type="button" className="unlock" disabled={!unlocked} onClick={onOpen}>
        {unlocked ? config.unlockButton : config.lockedButton}
      </button>
      {Number.isNaN(target) && <p className="hint">{config.noDateMessage}</p>}
    </div>
  );
}

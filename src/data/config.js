// Edit this file to change text, colours, dates and timings.
export const config = {
  name: 'Prachii✨',

  // Birthday as 'YYYY-MM-DD', e.g. '2027-01-31'. The button unlocks at 12:00 AM
  // on this day. While null, the site stays locked.
  birthdayDate: '2026-12-04',
  // UTC offset that "midnight" refers to. '+05:30' = India Standard Time.
  timezoneOffset: '+05:30',

  // Password for the corner "Preview" button on the lock screen
  previewPassword: 'Kartikey#123',

  loadingTitle: 'There is something for you...',
  loadingSubtitle: 'Good things take time',
  lockedTitle: 'Your surprise opens in',
  unlockedTitle: "It's your day!",
  lockedButton: 'Locked until midnight',
  unlockButton: 'Open your surprise',
  noDateMessage: 'The birthday date has not been set yet',
  countFrom: 3,
  greeting: 'HAPPY BIRTHDAY',
  openHint: 'Tap the card to open',
  nextHint: 'Tap the photos to turn the page',
  replayLabel: 'Replay',

  // Characters used in the falling digital rain
  rainText: 'HAPPYBIRTHDAY',

  // Optional: put a song in public/ and write e.g. 'song.mp3'
  music: null,

  colors: {
    background: '#14121f',
    pink: '#ff3d7f',
    softPink: '#ffb3dc',
    paper: '#fdf1dc',
    ink: '#a4553f',
  },

  // Milliseconds
  // photo = how long her photo stays in the digital rain before the greeting
  timing: { loading: 2500, count: 1200, word: 1800, photo: 3500, greeting: 3500 },
};

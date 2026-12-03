// 1. Copy your photos into public/photos/
// 2. Write their file names below, e.g. src: 'photos/beach.jpg'
// A missing file shows a numbered placeholder, so the site never looks broken.

// Each entry is one page of the book: a message and two photos.
export const pages = [
  {
    message: 'Happy birthday Prachii',
    photos: [
      { src: 'photos/1.jpg', alt: 'Memory 1' },
      { src: 'photos/2.jpg', alt: 'Memory 2' },
    ],
  },
  {
    message: "I'll never get tired of annoying you, and you better never stop reacting.",
    photos: [
      { src: 'photos/3.jpg', alt: 'Memory 3' },
      { src: 'photos/4.jpg', alt: 'Memory 4' },
    ],
  },
];

// The photo shown in the middle of the digital rain intro (replaces the old heart).
export const herPhoto = { src: 'photos/her-photo.jpg', alt: 'The birthday girl' };

// Extra photos that appear only in the final nested-square animation (optional).
// Example: { src: 'photos/5.jpg', alt: 'Memory 5' }
const extraPhotos = [
  { src: 'photos/5.jpg', alt: 'Memory 5' },
  { src: 'photos/6.jpg', alt: 'Memory 6' },
  { src: 'photos/7.jpg', alt: 'Memory 7' },
  { src: 'photos/8.jpg', alt: 'Memory 8' },
  { src: 'photos/9.jpg', alt: 'Memory 9' },
  { src: 'photos/10.jpg', alt: 'Memory 10' },
  { src: 'photos/11.jpg', alt: 'Memory 11' },
  { src: 'photos/12.jpg', alt: 'Memory 12' },
  { src: 'photos/13.jpg', alt: 'Memory 13' },
  { src: 'photos/14.jpg', alt: 'Memory 14' },
  { src: 'photos/15.jpg', alt: 'Memory 15' },
  { src: 'photos/16.jpg', alt: 'Memory 16' },
  { src: 'photos/17.jpg', alt: 'Memory 17' },
  { src: 'photos/18.jpg', alt: 'Memory 18' },
  { src: 'photos/19.jpg', alt: 'Memory 19' },
  { src: 'photos/20.jpg', alt: 'Memory 20' },
  { src: 'photos/21.jpg', alt: 'Memory 21' },
  { src: 'photos/22.jpg', alt: 'Memory 22' },
  { src: 'photos/23.jpg', alt: 'Memory 23' },
  { src: 'photos/24.jpg', alt: 'Memory 24' },
  { src: 'photos/25.jpg', alt: 'Memory 25' },
  { src: 'photos/26.jpg', alt: 'Memory 26' },
  { src: 'photos/27.jpg', alt: 'Memory 27' },
  { src: 'photos/28.jpg', alt: 'Memory 28' },
];

// Photos used in the final nested-square animation and its full-size preview.
// Every photo from the book pages is included automatically, and the list is
// repeated to fill every position, so you only ever edit THIS file.
export const finalPhotos = [...pages.flatMap((page) => page.photos), ...extraPhotos];

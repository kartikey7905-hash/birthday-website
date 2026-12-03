import { useMemo } from 'react';

const random = (max) => Math.random() * max;

export default function StarryBackground() {
  const { stars, cakes } = useMemo(
    () => ({
      stars: Array.from({ length: 110 }, () => ({
        left: `${random(100)}%`, top: `${random(100)}%`,
        width: 1 + random(2), height: 1 + random(2),
        animationDelay: `${random(4)}s`,
      })),
      cakes: Array.from({ length: 10 }, () => ({
        left: `${random(100)}%`,
        fontSize: 8 + random(10),
        animationDuration: `${9 + random(9)}s`,
        animationDelay: `-${random(15)}s`,
      })),
    }),
    []
  );

  return (
    <div className="sky" aria-hidden="true">
      {stars.map((style, i) => <span key={`s${i}`} className="star" style={style} />)}
      {cakes.map((style, i) => <span key={`c${i}`} className="float-cake" style={style}>🎂</span>)}
    </div>
  );
}

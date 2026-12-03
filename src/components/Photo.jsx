import { useState } from 'react';

export default function Photo({ photo }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="photo placeholder" role="img" aria-label={photo.alt}>
        {photo.src.split('/').pop()}
      </div>
    );
  }
  return <img className="photo" src={photo.src} alt={photo.alt} onError={() => setFailed(true)} />;
}

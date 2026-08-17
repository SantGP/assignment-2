// ============================================================
//  PosterMarquee.tsx
//  A self-scrolling strip of famous movie posters, shown on the
//  intro screen. Fetches each poster by title from OMDb once.
// ============================================================

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface PosterMarqueeProps {
  apiKey: string;
}

// Famous titles to show in the intro strip
const FAMOUS = [
  'Harry Potter and the Sorcerer\'s Stone',
  'Star Wars',
  'The Avengers',
  'The Evil Dead',
  'Anatomy of a Fall',
  'Decision to Leave',
  'Pinocchio',
  'Seven Samurai',
];

export default function PosterMarquee({ apiKey }: PosterMarqueeProps) {
  const [posters, setPosters] = useState<string[]>([]);

  // Fetch every poster once, when the component mounts
  useEffect(() => {
    const requests = FAMOUS.map((title) => {
      const url = new URL('https://www.omdbapi.com/');
      url.search = new URLSearchParams({
        apikey: apiKey,
        t: title, // "t" fetches one exact title
      }).toString();

      return fetch(url.toString())
        .then((res) => res.json())
        .then((data) => (data.Poster && data.Poster !== 'N/A' ? data.Poster : null))
        .catch(() => null);
    });

    Promise.all(requests).then((results) => {
      setPosters(results.filter((p): p is string => p !== null));
    });
  }, [apiKey]);

  if (posters.length === 0) return null;

  // Duplicate the list so the scroll loops seamlessly
  const loop = [...posters, ...posters];

  return (
    <div className="marqueeWrap">
      <div className="marqueeTrack">
        {loop.map((poster, i) => (
          <div key={i} className="marqueePoster">
            <Image src={poster} alt="Movie poster" width={120} height={180} />
          </div>
        ))}
      </div>
    </div>
  );
}
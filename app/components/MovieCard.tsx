// ============================================================
//  MovieCard.tsx
//  Displays a single movie/series result with a fixed layout
//  so all cards look uniform. The poster links to IMDb; there
//  is also a separate "More info" button.
// ============================================================

import Image from 'next/image';

interface MovieCardProps {
  title: string;
  year: string;
  type: string;
  poster: string;
  imdbID: string;
}

export default function MovieCard(props: MovieCardProps) {

  const posterSrc = props.poster !== 'N/A' ? props.poster : null;
  const typeLabel = props.type === 'movie' ? 'Movie' : props.type === 'series' ? 'Series' : props.type;
  const imdbUrl = 'https://www.imdb.com/title/' + String(props.imdbID);

  return (
    <div
      style={{
        background: '#1a1a1a',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #2a2a2a',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Poster — links to IMDb */}
      <a href={imdbUrl} target="_blank" rel="noopener noreferrer">
        <div style={{ width: '100%', aspectRatio: '2/3', background: '#111', overflow: 'hidden' }}>
          {posterSrc ? (
            <Image
              src={posterSrc}
              alt={props.title}
              width={200}
              height={300}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444', fontSize: '12px' }}>
              No poster
            </div>
          )}
        </div>
      </a>

      {/* Text area — grows to fill so all cards match height */}
      <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <p
          style={{
            fontSize: '13px',
            fontWeight: 600,
            lineHeight: 1.3,
            marginBottom: '4px',
            color: '#f0f0f0',
            // Clamp the title to 2 lines so heights stay equal
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '34px',
          }}
        >
          {props.title}
        </p>
        <p style={{ fontSize: '11px', color: '#888', marginBottom: '10px' }}>
          {props.year} · {typeLabel}
        </p>

        {/* "More info" button pushed to the bottom */}
        
          <a href={imdbUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            marginTop: 'auto',
            display: 'block',
            textAlign: 'center',
            padding: '6px',
            fontSize: '12px',
            borderRadius: '6px',
            border: '1px solid #333',
            color: '#ccc',
            textDecoration: 'none',
          }}
        >
          ℹ️ More info
        </a>
      </div>
    </div>
  );
}
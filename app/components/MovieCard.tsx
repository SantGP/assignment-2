// ============================================================
//  MovieCard.tsx
//  Displays a single movie/series result.
//  Receives movie data as props from MovieGrid.tsx
// ============================================================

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
    <a href={imdbUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
      <div
        style={{ background: '#1a1a1a', borderRadius: '10px', overflow: 'hidden', border: '1px solid #2a2a2a', cursor: 'pointer' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <div style={{ width: '100%', aspectRatio: '2/3', background: '#111', overflow: 'hidden' }}>
          {posterSrc ? (
            <img src={posterSrc} alt={props.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444', fontSize: '12px' }}>
              No poster
            </div>
          )}
        </div>

        <div style={{ padding: '10px' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, lineHeight: 1.3, marginBottom: '4px', overflow: 'hidden' }}>
            {props.title}
          </p>
          <p style={{ fontSize: '11px', color: '#888' }}>
            {props.year} · {typeLabel}
          </p>
        </div>
      </div>
    </a>
  );
}
// ============================================================
//  MovieGrid.tsx
//  Receives the array of movies from page.tsx and renders
//  a MovieCard for each result.
// ============================================================

import MovieCard from './MovieCard';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

interface MovieGridProps {
  movies: Movie[];
  status: string;
}

export default function MovieGrid({ movies, status }: MovieGridProps) {

  // Show status message when there are no movies yet
  if (movies.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: '#555', marginTop: '60px', fontSize: '14px' }}>
        {status}
      </p>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: '16px',
      }}
    >
      {movies.map((movie: Movie) => (
        <MovieCard
          key={movie.imdbID}
          title={movie.Title}
          year={movie.Year}
          type={movie.Type}
          poster={movie.Poster}
          imdbID={movie.imdbID}
        />
      ))}
    </div>
  );
}
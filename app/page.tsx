// ============================================================
//  page.tsx
//  Main page — connects all components together.
//  Uses useState to manage state and useEffect to fetch
//  data from the OMDB API when the search query changes.
// ============================================================

'use client';

import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';

const API_KEY = 'd5ac1b45';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export default function Home() {

  const [query, setQuery]       = useState<string>('');
  const [search, setSearch]     = useState<string>('');
  const [movies, setMovies]     = useState<Movie[]>([]);
  const [status, setStatus]     = useState<string>('Search for a movie or series above.');

  // useEffect runs the fetch every time "search" changes
 useEffect(() => {
  if (!search) return;

  const url = new URL('https://www.omdbapi.com/');
  url.search = new URLSearchParams({
    apikey: API_KEY,
    s: search,
    type: 'movie',
  }).toString();

  fetch(url.toString())
    .then((res) => res.json())
    .then((data) => {
      if (data.Response === 'True') {
        setMovies(data.Search);
        setStatus('');
      } else {
        setMovies([]);
        setStatus('No results found. Try a different search.');
      }
    })
    .catch(() => {
      setMovies([]);
      setStatus('Something went wrong. Please try again.');
    });

}, [search]);

  function handleSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearch(trimmed);
  }

  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>

      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 400, marginBottom: '4px' }}>
          🎬 Movie Search
        </h1>
        <p style={{ fontSize: '14px', color: '#888' }}>
          Search for any movie or series
        </p>
      </header>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
      />

      <MovieGrid
        movies={movies}
        status={status}
      />

    </main>
  );
}
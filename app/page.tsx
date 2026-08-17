// ============================================================
//  page.tsx
//  Main page. Toggles between the RandomPicker game (main)
//  and the search bar (secondary). Uses useState and useEffect.
// ============================================================

'use client';

import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import RandomPicker from './components/RandomPicker';
import styles from './page.module.css';

const API_KEY = 'd5ac1b45';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export default function Home() {
  const [mode, setMode] = useState<'pick' | 'search'>('pick');

  const [query, setQuery] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<string>('Search for a movie or series above.');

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
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>What Should I Watch?</h1>
        <p className={styles.subtitle}>
          Can&apos;t decide? Let us pick for you — or search on your own.
        </p>
      </header>

      {/* Toggle between modes */}
      <div className={styles.toggle}>
        <button
          onClick={() => setMode('pick')}
          className={`${styles.toggleBtn} ${mode === 'pick' ? styles.toggleBtnActive : ''}`}
        >
          Pick for me
        </button>
        <button
          onClick={() => setMode('search')}
          className={`${styles.toggleBtn} ${mode === 'search' ? styles.toggleBtnActive : ''}`}
        >
          Search
        </button>
      </div>

      {/* Active mode */}
      {mode === 'pick' ? (
        <RandomPicker apiKey={API_KEY} />
      ) : (
        <>
          <SearchBar query={query} onQueryChange={setQuery} onSearch={handleSearch} />
          <MovieGrid movies={movies} status={status} />
        </>
      )}
    </main>
  );
}
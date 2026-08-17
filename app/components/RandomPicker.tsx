// ============================================================
//  RandomPicker.tsx
//  The main feature: fetches 4 movies (one per random keyword)
//  and lets the user pick one to watch. OMDb has no "random"
//  endpoint, so we search random keywords to fake variety.
// ============================================================

'use client';

import { useState } from 'react';
import MovieCard from './MovieCard';
import PosterMarquee from './PosterMarquee';
import styles from '../page.module.css';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

interface RandomPickerProps {
  apiKey: string;
}

// Random keywords give us varied movies each time
const KEYWORDS = [
  'love', 'war', 'night', 'dark', 'life', 'world', 'star',
  'dream', 'blood', 'city', 'time', 'fire', 'king', 'game',
  'lost', 'home', 'day', 'man', 'girl', 'story',
];

export default function RandomPicker({ apiKey }: RandomPickerProps) {
  const [options, setOptions] = useState<Movie[]>([]);
  const [picked, setPicked] = useState<Movie | null>(null);
  const [status, setStatus] = useState<string>('');

  // Picks a random item from any array
  function randomFrom<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Fetches 4 movies, each from a different random keyword
  function getFourMovies() {
    setPicked(null);
    setStatus('Finding movies...');

    // Pick 4 different keywords (no repeats)
    const chosen: string[] = [];
    while (chosen.length < 4) {
      const word = randomFrom(KEYWORDS);
      if (!chosen.includes(word)) {
        chosen.push(word);
      }
    }

    // For each keyword, fetch and take one random movie
    const requests = chosen.map((word) => {
      const url = new URL('https://www.omdbapi.com/');
      url.search = new URLSearchParams({
        apikey: apiKey,
        s: word,
        type: 'movie',
      }).toString();

      return fetch(url.toString())
        .then((res) => res.json())
        .then((data) => {
          if (data.Response === 'True' && data.Search.length > 0) {
            return randomFrom(data.Search);
          }
          return null;
        })
        .catch(() => null);
    });

    // Wait for all 4 to finish
    Promise.all(requests)
      .then((results) => {
        const movies = results.filter((m) => m !== null) as Movie[];
        if (movies.length > 0) {
          setOptions(movies);
          setStatus('');
        } else {
          setStatus('Something went wrong. Try again.');
        }
      })
      .catch(() => {
        setStatus('Something went wrong. Try again.');
      });
  }

  return (
    <div className={styles.picker}>

      {/* Intro heading — only before the first pick */}
      {options.length === 0 && (
        <h2 className={styles.introHeading}>
          Can&apos;t decide what to watch tonight?
        </h2>
      )}

      {/* The button that starts / restarts the game */}
      <button onClick={getFourMovies} className={styles.pickButton}>
        Pick 4 movies for me
      </button>

      {/* Intro poster strip — only before the first pick */}
      {options.length === 0 && <PosterMarquee apiKey={apiKey} />}

      {/* Loading / error message */}
      {status && <p className={styles.statusMsg}>{status}</p>}

      {/* If the user has picked, show their choice */}
      {picked && (
        <p className={styles.watchLine}>
          🍿 Watch this one: <strong>{picked.Title}</strong>
        </p>
      )}

      {/* The 4 options — each with its own "Pick this" button */}
      {options.length > 0 && (
        <div className={styles.optionsGrid}>
          {options.map((movie: Movie) => {
            const isPicked = picked?.imdbID === movie.imdbID;
            return (
              <div
                key={movie.imdbID}
                className={`${styles.option} ${isPicked ? styles.optionPicked : ''}`}
              >
                <MovieCard
                  title={movie.Title}
                  year={movie.Year}
                  type={movie.Type}
                  poster={movie.Poster}
                  imdbID={movie.imdbID}
                />

                <button
                  onClick={() => setPicked(movie)}
                  className={`${styles.pickThisBtn} ${isPicked ? styles.pickThisBtnActive : ''}`}
                >
                  {isPicked ? '✓ Picked' : 'Pick this'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
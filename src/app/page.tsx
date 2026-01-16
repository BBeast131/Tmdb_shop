'use client';

import { useEffect, useState } from 'react';
import { Movie } from '@/types/movie';
import { fetchPopularMovies } from '@/lib/tmdb';
import MovieGrid from '@/components/MovieGrid';
import styles from '@/styles/Discovery.module.css';

export default function DiscoveryPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPopularMovies();
        setMovies(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load movies');
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Pop Movies</h1>
          <button className={styles.menuButton} aria-label="Menu">
            <span className={styles.menuIcon}>⋮</span>
          </button>
        </header>
        <div className={styles.content}>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Pop Movies</h1>
          <button className={styles.menuButton} aria-label="Menu">
            <span className={styles.menuIcon}>⋮</span>
          </button>
        </header>
        <div className={styles.content}>
          <p className={styles.error}>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Pop Movies</h1>
        <button className={styles.menuButton} aria-label="Menu">
          <span className={styles.menuIcon}>⋮</span>
        </button>
      </header>
      <div className={styles.content}>
        <MovieGrid movies={movies} />
      </div>
    </div>
  );
}

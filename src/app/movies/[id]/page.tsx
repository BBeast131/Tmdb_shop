'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Movie, Video } from '@/types/movie';
import { fetchMovieById, fetchMovieVideos } from '@/lib/tmdb';
import { buildImageUrl } from '@/lib/image';
import PlayIcon from '@/components/PlayIcon';
import LeftArrow from '@/components/LeftArrow';
import styles from '@/styles/Details.module.css';

function MovieDetailsHeader({ onBack }: { onBack: () => void }) {
  return (
    <header className={styles.header}>
      <button onClick={onBack} className={styles.backButton} aria-label="Back">
        <LeftArrow />
      </button>
      <h1 className={styles.title}>Movie details</h1>
      <button className={styles.menuButton} aria-label="Menu">
        <span className={styles.menuIcon}>⋮</span>
      </button>
    </header>
  );
}

export default function MovieDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMovie() {
      try {
        setLoading(true);
        setError(null);
        const id = params.id as string;
        const [movieData, videosData] = await Promise.all([
          fetchMovieById(id),
          fetchMovieVideos(id).catch(() => {
            // Silently fail for videos - not critical for page display
            return [];
          }),
        ]);
        setMovie(movieData);
        setVideos(videosData || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load movie');
      } finally {
        setLoading(false);
      }
    }

    if (params.id) {
      loadMovie();
    }
  }, [params.id]);

  const handleBack = () => {
    router.back();
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <MovieDetailsHeader onBack={handleBack} />
        <div className={styles.content}>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className={styles.container}>
        <MovieDetailsHeader onBack={handleBack} />
        <div className={styles.content}>
          <p className={styles.error}>Error: {error || 'Movie not found'}</p>
        </div>
      </div>
    );
  }

  const imageUrl = buildImageUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : '';
  const runtime = movie.runtime ? `${movie.runtime} mins` : '';
  
  const handleTrailerClick = (videoKey: string) => {
    window.open(`https://www.youtube.com/watch?v=${videoKey}`, '_blank');
  };

  return (
    <div className={styles.container}>
      <MovieDetailsHeader onBack={handleBack} />
      <div className={styles.content}>
        <div className={styles.movieTitleBar}>
          <h2 className={styles.movieTitle}>{movie.original_title}</h2>
        </div>
        <div className={styles.movieInfo}>
          <div className={styles.posterContainer}>
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={`${movie.original_title} poster`}
                className={styles.poster}
              />
            ) : (
              <div className={styles.placeholder}>No Image</div>
            )}
          </div>
          <div className={styles.details}>
            <div className={styles.detailItem}>
              <div className={styles.releaseYear}>{releaseYear}</div>
              <div className={styles.runtime}>{runtime}</div>
            </div>
            <div className={styles.detailItem}>
              <div className={styles.rating}>{movie.vote_average.toFixed(1)}/10</div>
              <div className={styles.addToFavoriteBar}>
                <h2 className={styles.addToFavorite}>Add to Favorite</h2>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.overview}>
          <p>{movie.overview}</p>
        </div>
        {videos.length > 0 && (
          <div className={styles.trailersSection}>
            <h3 className={styles.trailersHeading}>TRAILERS</h3>
            <div className={styles.trailersList}>
              {videos.map((video, index) => (
                <button
                  key={video.id}
                  className={styles.trailerButton}
                  onClick={() => handleTrailerClick(video.key)}
                  aria-label={`Play trailer ${index + 1}`}
                >
                  <PlayIcon />
                  <span className={styles.trailerText}>Play trailer {index + 1}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

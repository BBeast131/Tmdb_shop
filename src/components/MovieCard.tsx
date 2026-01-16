import Link from 'next/link';
import { Movie } from '@/types/movie';
import { buildImageUrl } from '@/lib/image';
import styles from '@/styles/MovieCard.module.css';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const imageUrl = buildImageUrl(movie.poster_path);

  return (
    <Link href={`/movies/${movie.id}`} className={styles.card}>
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
    </Link>
  );
}

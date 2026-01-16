import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';
import styles from '@/styles/MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
}

export default function MovieGrid({ movies }: MovieGridProps) {
  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

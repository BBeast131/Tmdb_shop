import { render, screen } from '@testing-library/react';
import MovieCard from '@/components/MovieCard';
import { Movie } from '@/types/movie';

const mockMovie: Movie = {
  id: 1,
  original_title: 'Test Movie',
  poster_path: '/test-poster.jpg',
  overview: 'Test overview',
  vote_average: 8.5,
  release_date: '2023-01-01',
};

describe('MovieCard', () => {
  it('should render movie title', () => {
    render(<MovieCard movie={mockMovie} />);
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
  });

  it('should render poster image with correct alt text', () => {
    render(<MovieCard movie={mockMovie} />);
    const image = screen.getByAltText('Test Movie poster');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', expect.stringContaining('test-poster.jpg'));
  });

  it('should render placeholder when poster_path is null', () => {
    const movieWithoutPoster: Movie = {
      ...mockMovie,
      poster_path: null,
    };
    render(<MovieCard movie={movieWithoutPoster} />);
    expect(screen.getByText('No Image')).toBeInTheDocument();
  });

  it('should link to movie details page', () => {
    render(<MovieCard movie={mockMovie} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/movies/1');
  });
});

import { render, screen } from '@testing-library/react';
import MovieGrid from '@/components/MovieGrid';
import { Movie } from '@/types/movie';

const mockMovies: Movie[] = [
  {
    id: 1,
    original_title: 'Movie 1',
    poster_path: '/poster1.jpg',
    overview: 'Overview 1',
    vote_average: 8.0,
    release_date: '2023-01-01',
  },
  {
    id: 2,
    original_title: 'Movie 2',
    poster_path: '/poster2.jpg',
    overview: 'Overview 2',
    vote_average: 7.5,
    release_date: '2023-02-01',
  },
];

describe('MovieGrid', () => {
  it('should render all movies', () => {
    render(<MovieGrid movies={mockMovies} />);
    expect(screen.getByText('Movie 1')).toBeInTheDocument();
    expect(screen.getByText('Movie 2')).toBeInTheDocument();
  });

  it('should render empty grid when no movies provided', () => {
    const { container } = render(<MovieGrid movies={[]} />);
    const grid = container.querySelector('[class*="grid"]');
    expect(grid).toBeInTheDocument();
  });

  it('should render correct number of movie cards', () => {
    render(<MovieGrid movies={mockMovies} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
  });
});

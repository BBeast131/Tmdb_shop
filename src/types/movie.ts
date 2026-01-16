export interface Movie {
  id: number;
  original_title: string;
  poster_path: string | null;
  overview: string;
  vote_average: number;
  release_date: string;
  runtime: number | null;
}

export interface PopularMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface Video {
  id: string;
  key: string;
  site: string;
  type: string;
  official: boolean;
}

export interface VideosResponse {
  results: Video[];
}

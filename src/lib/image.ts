const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';
const DEFAULT_POSTER_SIZE = 'w185';

export function buildImageUrl(posterPath: string | null): string {
  if (!posterPath) {
    return '';
  }
  return `${TMDB_IMAGE_BASE_URL}${DEFAULT_POSTER_SIZE}${posterPath}`;
}

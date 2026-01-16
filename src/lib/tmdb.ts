import { Movie, PopularMoviesResponse, VideosResponse, Video } from '@/types/movie';

const TMDB_API_BASE_URL = 'https://api.themoviedb.org/3';

// Cache API key to avoid repeated env lookups
let cachedApiKey: string | null = null;

function getApiKey(): string {
  if (!cachedApiKey) {
    cachedApiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY || '';
    if (!cachedApiKey) {
      throw new Error('NEXT_PUBLIC_TMDB_API_KEY is not set');
    }
  }
  return cachedApiKey;
}

async function fetchFromTMDB<T>(endpoint: string): Promise<T> {
  const apiKey = getApiKey();
  const url = `${TMDB_API_BASE_URL}${endpoint}${endpoint.includes('?') ? '&' : '?'}api_key=${apiKey}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

export async function fetchPopularMovies(): Promise<Movie[]> {
  try {
    const data = await fetchFromTMDB<PopularMoviesResponse>('/movie/popular');
    return data.results;
  } catch (error) {
    throw new Error(`Failed to fetch popular movies: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function fetchMovieById(id: string): Promise<Movie> {
  try {
    const movie = await fetchFromTMDB<Movie>(`/movie/${id}`);
    return movie;
  } catch (error) {
    throw new Error(`Failed to fetch movie ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function fetchMovieVideos(id: string): Promise<Video[]> {
  try {
    // Use the same API key method that works for other endpoints
    // The videos endpoint works with API key authentication
    const data = await fetchFromTMDB<VideosResponse>(`/movie/${id}/videos`);
    
    // Early return if no results
    if (!data.results || data.results.length === 0) {
      return [];
    }
    
    // Filter and prioritize trailers according to the user's requirements
    // Single pass: filter YouTube trailers and separate official/unofficial
    const officialTrailers: Video[] = [];
    const unofficialTrailers: Video[] = [];
    
    for (const video of data.results) {
      if (video.type === 'Trailer' && video.site === 'YouTube') {
        if (video.official) {
          officialTrailers.push(video);
        } else {
          unofficialTrailers.push(video);
        }
      }
    }
    
    // Return official trailers first, then unofficial, otherwise any trailers
    if (officialTrailers.length > 0 || unofficialTrailers.length > 0) {
      return [...officialTrailers, ...unofficialTrailers];
    }
    
    // Fallback: return any trailers (not just YouTube)
    return data.results.filter(v => v.type === 'Trailer');
  } catch (error) {
    throw new Error(`Failed to fetch videos for movie ${id}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

import { buildImageUrl } from '@/lib/image';

describe('buildImageUrl', () => {
  it('should build correct TMDB image URL', () => {
    const posterPath = '/test-poster.jpg';
    const url = buildImageUrl(posterPath);
    expect(url).toBe('https://image.tmdb.org/t/p/w185/test-poster.jpg');
  });

  it('should return empty string for null poster path', () => {
    const url = buildImageUrl(null);
    expect(url).toBe('');
  });

  it('should return empty string for empty poster path', () => {
    const url = buildImageUrl('');
    expect(url).toBe('');
  });
});

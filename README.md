# Movie Discovery Web App

A mobile-first web application for discovering popular movies, built as a technical assessment using Next.js, React, and TypeScript.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **CSS Modules**
- **Jest + React Testing Library**

## Architecture

### Project Structure

```
src/
├─ app/
│  ├─ layout.tsx          # Root layout
│  ├─ page.tsx             # Discovery page
│  └─ movies/[id]/page.tsx # Movie details page
├─ components/
│  ├─ MovieGrid.tsx        # Grid container for movies
│  ├─ MovieCard.tsx        # Individual movie card
│  └─ RatingBadge.tsx      # Rating display component
├─ lib/
│  ├─ tmdb.ts              # TMDB API client
│  └─ image.ts             # Image URL builder utility
├─ types/
│  └─ movie.ts             # TypeScript type definitions
├─ styles/
│  ├─ globals.css          # Global styles and resets
│  ├─ MovieGrid.module.css
│  ├─ MovieCard.module.css
│  ├─ RatingBadge.module.css
│  ├─ Discovery.module.css
│  └─ Details.module.css
└─ __tests__/              # Test files
```

### Component Architecture

- **Pages**: Handle data fetching and state management
- **Components**: Presentational, reusable, and never fetch data
- **Utilities**: Pure functions for API calls and image URL building

### Data Flow

1. **Discovery Page** (`app/page.tsx`):
   - Fetches popular movies using `fetchPopularMovies()` from `lib/tmdb.ts`
   - Renders `MovieGrid` component with fetched movies
   - Handles loading and error states

2. **Details Page** (`app/movies/[id]/page.tsx`):
   - Extracts movie ID from route parameters
   - Fetches movie details using `fetchMovieById()` from `lib/tmdb.ts`
   - Displays movie information (title, poster, overview, rating, release date)

3. **Components**:
   - `MovieGrid`: Receives movies array as props, renders `MovieCard` components
   - `MovieCard`: Displays poster and title, navigates to details page on click
   - `RatingBadge`: Displays `vote_average` with accessible labeling

## TMDB API Setup

1. Get your API key from [TMDB](https://www.themoviedb.org/settings/api)
2. Create a `.env.local` file in the root directory
3. Add your API key:

```
NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
```

4. Restart your development server

## Styling Approach

- **Mobile-first**: All styles are designed for mobile devices first
- **CSS Modules**: Scoped styles using CSS Modules
- **Rem units**: Consistent spacing using rem units
- **No UI libraries**: Pure CSS only, no external component libraries
- **Pixel-accurate**: Spacing matches Figma mockup closely

## Testing Strategy

Tests are written using Jest and React Testing Library:

- **Unit tests**: Test utilities (e.g., `image.ts`)
- **Component tests**: Test component rendering and behavior
- **No snapshot tests**: Focus on correctness over coverage

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Development

Install dependencies:
```bash
npm install
```

Run development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Out of Scope (By Design)

The following features are intentionally excluded to keep the implementation focused:

- Backend/API routes
- Authentication
- Database
- Desktop layouts
- UI component libraries
- Caching or retry logic
- Favorite/bookmark functionality
- Trailers section
- Additional movie metadata beyond requirements

## Future Enhancements

Potential improvements for a production application:

- Server-side rendering (SSR) for better SEO
- Image optimization and lazy loading
- Error boundaries for better error handling
- Loading skeletons instead of text
- Search functionality
- Filtering and sorting options
- Pagination for movie lists
- Responsive design for tablet and desktop
- Accessibility improvements (ARIA labels, keyboard navigation)
- Performance optimizations (memoization, code splitting)

## Screenshots

<div style="display: flex; gap: 20px;">
  <img src="./public/start.png" alt="Start Page" width="300" />
  <img src="./public/detail.png" alt="Detail Page" width="300" />
</div>
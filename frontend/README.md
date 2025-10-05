# Frontend - Flagged Posts Review Tool

React app for reviewing and managing flagged social media posts.

## Setup

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

Make sure the backend is running on `http://localhost:3001`

## Features

### URL State Management

Filters are synced with the URL automatically - you can share filtered views by copying the URL:

- `/?status=FLAGGED&page=2`
- `/?platform=twitter&search=politics`

Browser back/forward buttons work with filters.

### Filtering

- Status (Flagged, Under Review, Approved, Rejected)
- Platform (Twitter, Facebook, TikTok, Instagram)
- Tag
- Text search

### Other

- React Query for caching and optimistic updates
- Active filters display with removable chips
- Pagination
- Loading states

## Key Files

- `hooks/usePostFilters.ts` - URL state management with nuqs
- `hooks/usePosts.ts` - React Query hooks for API calls
- `services/postsService.ts` - API methods using Axios
- `constants/posts.ts` - Shared constants (statuses, platforms, labels)
- `pages/PostsPage.tsx` - Main page
- `components/` - Reusable UI components

## Assumptions

- Backend API runs on `http://localhost:3001/api`
- Filters reset to page 1 when changed
- Empty filter values are removed from URL (keeps URLs clean)
- Tag input is case-insensitive (backend normalizes to lowercase)
- Page size is fixed at 10 posts per page

## Scripts

- `npm run dev` - Development server
- `npm run build` - Build for production

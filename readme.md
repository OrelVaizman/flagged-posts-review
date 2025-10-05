# Flagged Posts Review Tool

Full-stack application for reviewing and managing flagged social media posts.

## Tech Stack

**Frontend:**

- React 18 + TypeScript
- Material-UI v7
- TanStack React Query
- Axios
- nuqs (URL state management)

**Backend:**

- Express + TypeScript
- In-memory data storage
- RESTful API

## Quick Start

### Prerequisites

- Node.js 18+
- npm

### Installation & Running

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Run Development Servers

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

Backend runs on `http://localhost:3001`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

Frontend runs on `http://localhost:3000`

Open `http://localhost:3000` in your browser.

## Features

- **Filter posts** by status, platform, tag, and text search
- **URL state management** - shareable filtered views
- **Update post status** inline
- **Manage tags** - add/remove tags on posts
- **Pagination** with smooth navigation
- **Optimistic updates** for instant UI feedback
- **Active filters display** with removable chips

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── types/           # TypeScript types
│   │   ├── services/        # Business logic
│   │   ├── controllers/     # Request handlers
│   │   ├── routes/          # API routes
│   │   ├── server.ts        # App entry
│   │   └── mock-posts.json  # Sample data
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/        # API clients
│   │   ├── hooks/           # React Query & URL state hooks
│   │   ├── components/      # UI components
│   │   ├── pages/           # Page components
│   │   ├── constants/       # Shared constants
│   │   └── providers/       # Context providers
│   └── package.json
│
└── README.md
```

## API Endpoints

- `GET /api/posts` - List posts with filters & pagination
- `PATCH /api/posts/:id/status` - Update post status
- `POST /api/posts/:id/tags` - Add tag to post
- `DELETE /api/posts/:id/tags/:tag` - Remove tag from post

See individual README files in `backend/` and `frontend/` for details.

## Notes

- Data is stored in memory (resets on backend restart)
- No authentication required
- CORS enabled for local development
- Tags are case-insensitive and normalized to lowercase
- URL filters are automatically synced and shareable

## Development

Each folder has its own README with detailed information:

- `backend/README.md` - API documentation and backend details
- `frontend/README.md` - Frontend architecture and setup

## Scripts

**Backend:**

- `npm run dev` - Development server with auto-reload
- `npm run build` - Compile TypeScript
- `npm start` - Run production build

**Frontend:**

- `npm run dev` - Development server
- `npm run build` - Production build

## Assignment Notes

This project was built as a home assignment with focus on:

- Clean code architecture and separation of concerns
- Type safety with TypeScript throughout
- Modern React patterns (hooks, React Query, URL state)
- Elegant filtering and state management
- User-friendly UI/UX

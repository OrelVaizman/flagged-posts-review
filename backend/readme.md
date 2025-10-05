# Backend - Flagged Posts API

Express API for managing flagged social media posts.

## Setup

```bash
npm install
npm run dev
```

API runs on `http://localhost:3001`

## Project Structure

```
src/
├── types/              # TypeScript types
│   └── post.types.ts
├── services/           # Business logic
│   └── posts.service.ts
├── controllers/        # Request handlers
│   └── posts.controller.ts
├── routes/             # Route definitions
│   ├── index.ts           # Main routes
│   └── posts.routes.ts    # Posts routes
├── server.ts           # App entry point
└── mock-posts.json     # Sample data
```

## API Endpoints

### GET /api/posts

Get posts with filters and pagination

**Query params:**

- `status` - Filter by status (FLAGGED, UNDER_REVIEW, APPROVED, REJECTED,DISMISSED)
- `platform` - Filter by platform (twitter, facebook, tiktok, instagram, telegram, reddit)
- `tag` - Filter by tag
- `search` - Text search
- `offset` - Pagination offset (default: 0)
- `limit` - Results per page (default: 10)

**Response:**

```json
{
  "posts": [...],
  "total": 15,
  "page": 1,
  "limit": 10
}
```

### PATCH /api/posts/:id/status

Update post status

**Body:**

```json
{
  "status": "APPROVED"
}
```

### POST /api/posts/:id/tags

Add tag to post

**Body:**

```json
{
  "tag": "urgent"
}
```

### DELETE /api/posts/:id/tags/:tag

Remove tag from post

### GET /api/health

Health check

## Features

- **Smart filtering** - Multiple filters combined with AND logic
- **Case-insensitive search** - Text search is case-insensitive
- **Tag normalization** - Tags converted to lowercase
- **Duplicate prevention** - Can't add same tag twice
- **Pagination** - Offset/limit based pagination

## Scripts

- `npm run dev` - Development with auto-reload
- `npm run build` - Compile TypeScript
- `npm start` - Run compiled code

## Assumptions

- CORS enabled for all origins
- Tags are case-insensitive and normalized to lowercase

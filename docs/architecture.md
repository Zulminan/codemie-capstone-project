# Architecture & Design (HLD / LLD / Wireframes)

## High-Level Design (HLD)
- **Frontend (`src/frontend/index.html`):** Filter controls (Format, Language, Year, Min Rating) + card grid calling `/api/books`.
- **Backend (`src/backend/server.js`):** Node.js `http` server serving static UI, `/api/health`, and filtered `/api/books` JSON.
- **Database (`db/schema.sql`):** SQLite schema and seed data for Non-fiction books.
- **Build & Artifact (`scripts/build.sh`):** Packages backend, frontend, and SQLite DB into `dist/bookstore-artifact.tar.gz`.

## Low-Level Design (LLD)
- `GET /api/health` -> `{ "status": "ok" }`
- `GET /api/books?format=&language=&year=&minRating=` -> Filtered Non-fiction array.

## Wireframe (ASCII)
```text
[ Non-fiction Bookstore ]
[ Format v ] [ Language v ] [ Year ] [ Rating v ] [Apply Filters] [Clear Filters]
Showing N book(s)
[ Card 1 ]  [ Card 2 ]  [ Card 3 ]

eof

# Bookstore SDLC Capstone (HITL + Tooling)

Lightweight Non-fiction Bookstore catalog built for the AI-Assistant-Driven SDLC Capstone with Human-in-the-Loop gates.

## Quick Start
1. Build artifact: ./scripts/build.sh
2. Run locally: node dist/backend/server.js
3. Open http://localhost:3000
4. Run tests: npx playwright test tests/e2e/bookstore-filters.spec.ts

## Code Review Notes (HITL)
- Verified filter logic for format, language, year, and minRating
- Verified Clear Filters resets all 6 Non-fiction books

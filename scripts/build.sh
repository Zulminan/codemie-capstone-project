#!/usr/bin/env bash
set -euo pipefail

rm -rf dist
mkdir -p dist/backend dist/frontend dist/db

cp src/backend/server.js dist/backend/server.js
cp src/frontend/index.html dist/frontend/index.html
cp db/schema.sql dist/db/schema.sql

if command -v sqlite3 >/dev/null 2>&1; then
  rm -f dist/db/bookstore.db
  sqlite3 dist/db/bookstore.db < db/schema.sql
  echo "SQLite DB built at dist/db/bookstore.db"
else
  echo "sqlite3 CLI not found; skipped DB binary build (schema copied to dist/db/schema.sql)"
fi

tar -czf dist/bookstore-artifact.tar.gz -C dist backend frontend db
echo "Build complete: dist/bookstore-artifact.tar.gz"

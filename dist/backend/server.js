const http = require('http');
const fs = require('fs');
const path = require('path');

const books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear', category: 'Non-fiction', format: 'Paperback', language: 'English', published_year: 2018, rating: 4.8, price: 499 },
  { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', category: 'Non-fiction', format: 'Hardcover', language: 'English', published_year: 2015, rating: 4.7, price: 699 },
  { id: 3, title: 'The Psychology of Money', author: 'Morgan Housel', category: 'Non-fiction', format: 'eBook', language: 'English', published_year: 2020, rating: 4.6, price: 299 },
  { id: 4, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', category: 'Non-fiction', format: 'Paperback', language: 'Hindi', published_year: 1999, rating: 4.9, price: 250 },
  { id: 5, title: 'Deep Work', author: 'Cal Newport', category: 'Non-fiction', format: 'Audiobook', language: 'English', published_year: 2016, rating: 4.5, price: 399 },
  { id: 6, title: 'Ikigai', author: 'Hector Garcia', category: 'Non-fiction', format: 'Paperback', language: 'Spanish', published_year: 2016, rating: 4.4, price: 349 }
];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  if (url.pathname === '/api/books') {
    let result = books.filter(b => b.category === 'Non-fiction');
    const format = url.searchParams.get('format');
    const language = url.searchParams.get('language');
    const year = url.searchParams.get('year');
    const minRating = url.searchParams.get('minRating');

    if (format) result = result.filter(b => b.format.toLowerCase() === format.toLowerCase());
    if (language) result = result.filter(b => b.language.toLowerCase() === language.toLowerCase());
    if (year) result = result.filter(b => b.published_year >= Number(year));
    if (minRating) result = result.filter(b => b.rating >= Number(minRating));

    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(result));
  }

  if (url.pathname === '/' || url.pathname === '/index.html') {
    const htmlPath = path.join(__dirname, '../frontend/index.html');
    const html = fs.readFileSync(htmlPath, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(html);
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Bookstore running at http://localhost:${PORT}`));

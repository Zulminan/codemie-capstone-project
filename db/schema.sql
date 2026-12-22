CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  category TEXT NOT NULL,
  format TEXT NOT NULL,          -- Paperback, Hardcover, eBook, Audiobook
  language TEXT NOT NULL,        -- English, Hindi, Spanish
  published_year INTEGER NOT NULL,
  rating REAL NOT NULL,          -- 1.0 to 5.0
  price REAL NOT NULL
);

INSERT INTO books (title, author, category, format, language, published_year, rating, price) VALUES
('Atomic Habits', 'James Clear', 'Non-fiction', 'Paperback', 'English', 2018, 4.8, 499),
('Sapiens', 'Yuval Noah Harari', 'Non-fiction', 'Hardcover', 'English', 2015, 4.7, 699),
('The Psychology of Money', 'Morgan Housel', 'Non-fiction', 'eBook', 'English', 2020, 4.6, 299),
('Wings of Fire', 'A.P.J. Abdul Kalam', 'Non-fiction', 'Paperback', 'Hindi', 1999, 4.9, 250),
('Deep Work', 'Cal Newport', 'Non-fiction', 'Audiobook', 'English', 2016, 4.5, 399),
('Ikigai', 'Hector Garcia', 'Non-fiction', 'Paperback', 'Spanish', 2016, 4.4, 349);

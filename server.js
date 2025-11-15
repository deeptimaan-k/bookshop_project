const express = require('express');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'secretkey_for_demo_only_change_in_prod';

app.use(bodyParser.json());

// Load or init data files
const DATA_DIR = path.join(__dirname);
const BOOKS_FILE = path.join(DATA_DIR, 'books.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function readJson(p) {
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p));
}
function writeJson(p, obj) {
  fs.writeFileSync(p, JSON.stringify(obj, null, 2));
}

// Initialize files if absent
if (!fs.existsSync(BOOKS_FILE)) {
  const sampleBooks = [
    {
      "isbn":"9780143128540",
      "title":"The Alchemist",
      "author":"Paulo Coelho",
      "reviews": {
        "alice":"A timeless classic.",
        "bob":"Inspiring."
      }
    },
    {
      "isbn":"9780062315007",
      "title":"Sapiens",
      "author":"Yuval Noah Harari",
      "reviews": {}
    },
    {
      "isbn":"9780307271037",
      "title":"The Road",
      "author":"Cormac McCarthy",
      "reviews": {}
    }
  ];
  writeJson(BOOKS_FILE, sampleBooks);
}

if (!fs.existsSync(USERS_FILE)) {
  writeJson(USERS_FILE, []);
}

// Utility functions
function getBooks() {
  return readJson(BOOKS_FILE) || [];
}
function saveBooks(b) {
  writeJson(BOOKS_FILE, b);
}
function getUsers() {
  return readJson(USERS_FILE) || [];
}
function saveUsers(u) {
  writeJson(USERS_FILE, u);
}

// Auth middleware
function authenticate(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth) return res.status(401).json({ error: 'Authorization header missing' });
  const parts = auth.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ error: 'Malformed Authorization header' });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Routes for general users
// Task 1: Get the book list available in the shop.
app.get('/books', (req, res) => {
  const books = getBooks();
  res.json(books);
});

// Task 2: Get the books based on ISBN.
app.get('/books/isbn/:isbn', (req, res) => {
  const books = getBooks();
  const b = books.find(x => x.isbn === req.params.isbn);
  if (!b) return res.status(404).json({ error: 'Book not found' });
  res.json(b);
});

// Task 3: Get all books by Author.
app.get('/books/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  const books = getBooks();
  const filtered = books.filter(b => b.author.toLowerCase().includes(author));
  res.json(filtered);
});

// Task 4: Get all books based on Title
app.get('/books/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  const books = getBooks();
  const filtered = books.filter(b => b.title.toLowerCase().includes(title));
  res.json(filtered);
});

// Task 5: Get book Review.
app.get('/books/review/:isbn', (req, res) => {
  const books = getBooks();
  const b = books.find(x => x.isbn === req.params.isbn);
  if (!b) return res.status(404).json({ error: 'Book not found' });
  res.json(b.reviews || {});
});

// Task 6: Register New user
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const users = getUsers();
  if (users.find(u => u.username === username)) return res.status(409).json({ error: 'User exists' });
  const hashed = await bcrypt.hash(password, 8);
  users.push({ username, password: hashed });
  saveUsers(users);
  res.json({ success: true, username });
});

// Task 7: Login as Registered user
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const users = getUsers();
  const u = users.find(x => x.username === username);
  if (!u) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// Registered users: add/modify review - Task 8
app.post('/books/review/:isbn', authenticate, (req, res) => {
  const { review } = req.body;
  if (!review) return res.status(400).json({ error: 'review required' });
  const username = req.user.username;
  const books = getBooks();
  const b = books.find(x => x.isbn === req.params.isbn);
  if (!b) return res.status(404).json({ error: 'Book not found' });
  b.reviews = b.reviews || {};
  b.reviews[username] = review;
  saveBooks(books);
  res.json({ success: true, reviews: b.reviews });
});

// Task 9: Delete book review added by that particular user
app.delete('/books/review/:isbn', authenticate, (req, res) => {
  const username = req.user.username;
  const books = getBooks();
  const b = books.find(x => x.isbn === req.params.isbn);
  if (!b) return res.status(404).json({ error: 'Book not found' });
  b.reviews = b.reviews || {};
  if (!b.reviews[username]) return res.status(404).json({ error: 'Review by user not found' });
  delete b.reviews[username];
  saveBooks(books);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Bookshop server running on port ${PORT}`);
});
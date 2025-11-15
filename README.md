# Bookshop Project (Assignment)

This project implements a simple Bookshop REST API using Node.js and Express, plus a Node.js client demonstrating the required 4 methods.

## Tasks implemented (mapping to assignment)

General users:
- Task 1: Get the book list available in the shop.  (GET /books)
- Task 2: Get the books based on ISBN.           (GET /books/isbn/:isbn)
- Task 3: Get all books by Author.               (GET /books/author/:author)
- Task 4: Get all books based on Title           (GET /books/title/:title)
- Task 5: Get book Review.                       (GET /books/review/:isbn)
- Task 6: Register New user                      (POST /register)
- Task 7: Login as a Registered user             (POST /login)

Registered Users:
- Task 8: Add/Modify a book review.              (POST /books/review/:isbn) (Auth required)
- Task 9: Delete book review added by that user (DELETE /books/review/:isbn) (Auth required)

Node.JS program with 4 methods (Client - client.js):
- Task 10: Get all books – Using async callback function – implemented as `getAllBooksAsyncCallback(callback)`.
- Task 11: Search by ISBN – Using Promises – implemented as `searchByISBNPromise(isbn)`.
- Task 12: Search by Author – implemented with async/await as `searchByAuthor(author)`.
- Task 13: Search by Title – implemented with async/await as `searchByTitle(title)`.

## Quick start (local)

1. Extract the zip and open a terminal at the project root.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start server:
   ```bash
   npm start
   ```
   Server listens on port 3000 by default.
4. In another terminal you can run the demo client to exercise the 4 methods:
   ```bash
   npm run client
   ```

## Notes
- Authentication uses JWTs (for demonstration only use a secure `JWT_SECRET` in production).
- Data is stored in local JSON files (`books.json`, `users.json`) for simplicity.
- You can use `curl` or Postman to test endpoints.

## Files
- server.js       : Express server implementation
- client.js       : Node client (implements required 4 methods)
- books.json      : Sample data (created automatically on first run if missing)
- users.json      : User store (created automatically if missing)
- package.json    : Project manifest
- README.md       : This file
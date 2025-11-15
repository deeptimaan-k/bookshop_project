/*
Node.js client demonstrating the four methods.
Requirements: axios (install with `npm i axios`)
Usage examples are at the bottom.
*/

const axios = require('axios');
const BASE = process.env.BASE_URL || 'http://localhost:3000';

// Task 10: Get all books – Using async callback function – 2 Points
// The function is async and accepts a callback(err, data).
async function getAllBooksAsyncCallback(callback) {
  try {
    const res = await axios.get(`${BASE}/books`);
    callback(null, res.data);
  } catch (err) {
    callback(err);
  }
}

// Task 11: Search by ISBN – Using Promises – 2 Points
function searchByISBNPromise(isbn) {
  return new Promise((resolve, reject) => {
    axios.get(`${BASE}/books/isbn/${encodeURIComponent(isbn)}`)
      .then(resp => resolve(resp.data))
      .catch(err => reject(err.response ? err.response.data : err.message));
  });
}

// Task 12: Search by Author – using async/await
async function searchByAuthor(author) {
  const resp = await axios.get(`${BASE}/books/author/${encodeURIComponent(author)}`);
  return resp.data;
}

// Task 13: Search by Title - using async/await
async function searchByTitle(title) {
  const resp = await axios.get(`${BASE}/books/title/${encodeURIComponent(title)}`);
  return resp.data;
}

// Export functions for use in other scripts / tests
module.exports = {
  getAllBooksAsyncCallback,
  searchByISBNPromise,
  searchByAuthor,
  searchByTitle
};

// Example usage when run as a script
if (require.main === module) {
  (async () => {
    console.log('Demo client running against', BASE);

    // Task 10 demo
    getAllBooksAsyncCallback((err, books) => {
      if (err) return console.error('Task10 error:', err);
      console.log('Task10 - All books:', books);
    });

    // Task 11 demo
    searchByISBNPromise('9780143128540')
      .then(book => console.log('Task11 - Book by ISBN:', book))
      .catch(e => console.error('Task11 error:', e));

    // Task 12 demo
    const byAuthor = await searchByAuthor('Paulo Coelho');
    console.log('Task12 - Books by author:', byAuthor);

    // Task 13 demo
    const byTitle = await searchByTitle('Sapiens');
    console.log('Task13 - Books by title:', byTitle);
  })();
}
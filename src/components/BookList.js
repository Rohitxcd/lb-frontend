import React, { useEffect, useState } from "react";

// ✅ Base URL of your deployed backend
const API_BASE = "https://lb-backend-0el0.onrender.com/api/books";

function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    fetch(API_BASE) // fetch all books
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  const handleSearch = async () => {
    if (!search.trim()) return;

    try {
      const res = await fetch(`${API_BASE}/search/${search}`);
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Error searching book:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Library Books</h1>

      {/* Search Section */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Search book..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {/* Search Result */}
      {result && (
        <div className="mb-6 p-4 bg-gray-100 rounded">
          {result.message ? (
            <p>{result.message}</p>
          ) : (
            <p>
              <strong>{result.title}</strong> is{" "}
              {result.available ? "Available" : "Out of Stock"}
            </p>
          )}
        </div>
      )}

      {/* Book Grid */}
      <div className="grid grid-cols-3 gap-4">
        {books.length === 0 ? (
          <p>No books available</p>
        ) : (
          books.map((book) => (
            <div key={book._id} className="border rounded p-4 shadow">
              <h2 className="text-lg font-semibold">{book.title}</h2>
              <p>Author: {book.author}</p>
              <p>Genre: {book.genre}</p>
              <p>Published Year: {book.publishedYear}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BookList;


import React, { useState, useEffect } from "react";

// ✅ Base URL of your deployed backend
const API_BASE = "https://lb-backend-0el0.onrender.com/api/books";

export default function AdminPanel() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", genre: "", publishedYear: "", available: true });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await fetch(API_BASE);
      const data = await res.json();
      setBooks(data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        // Update book
        await fetch(`${API_BASE}/${editing}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        setEditing(null);
      } else {
        // Add book
        await fetch(API_BASE, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }

      setForm({ title: "", author: "", genre: "", publishedYear: "", available: true });
      fetchBooks();
    } catch (err) {
      console.error("Error submitting book:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
      fetchBooks();
    } catch (err) {
      console.error("Error deleting book:", err);
    }
  };

  const startEdit = (book) => {
    setForm(book);
    setEditing(book._id);
  };

  const toggleAvailability = async (book) => {
    try {
      await fetch(`${API_BASE}/${book._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...book, available: !book.available }),
      });
      fetchBooks();
    } catch (err) {
      console.error("Error toggling availability:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      {/* Add/Edit Form */}
      <form onSubmit={handleSubmit} className="bg-gray-100 p-5 rounded-xl mb-6 shadow">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <input
          type="text"
          placeholder="Genre"
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <input
          type="number"
          placeholder="Published Year"
          value={form.publishedYear}
          onChange={(e) => setForm({ ...form, publishedYear: e.target.value })}
          className="w-full p-2 mb-3 border rounded"
          required
        />
        <label className="flex items-center mb-3">
          <input
            type="checkbox"
            checked={form.available}
            onChange={(e) => setForm({ ...form, available: e.target.checked })}
            className="mr-2"
          />
          Available
        </label>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          {editing ? "Update Book" : "Add Book"}
        </button>
      </form>

      {/* Book List with Edit/Delete/Toggle Availability */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <div key={book._id} className="bg-white shadow-lg rounded-2xl p-5 border hover:shadow-xl transition">
            <h2 className="text-xl font-semibold">{book.title}</h2>
            <p className="text-gray-600">by {book.author}</p>
            <p className="text-gray-600">Genre: {book.genre}</p>
            <p className="text-gray-600">Published: {book.publishedYear}</p>
            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                book.available
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {book.available ? "Available" : "Not Available"}
            </span>
            <div className="mt-4 flex space-x-2">
              <button onClick={() => startEdit(book)} className="bg-yellow-500 text-white px-3 py-1 rounded">
                Edit
              </button>
              <button onClick={() => handleDelete(book._id)} className="bg-red-600 text-white px-3 py-1 rounded">
                Delete
              </button>
              <button onClick={() => toggleAvailability(book)} className="bg-purple-600 text-white px-3 py-1 rounded">
                Toggle Availability
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// src/App.js
import React, { useState } from "react";
import BookList from "./components/BookList";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [view, setView] = useState("user"); // "user" or "admin"

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen">
        {/* Header */}
        <header className="p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Library Management</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setView("user")}
              className={`px-4 py-2 rounded ${
                view === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 dark:bg-gray-700 dark:text-gray-200"
              }`}
            >
              User
            </button>
            <button
              onClick={() => setView("admin")}
              className={`px-4 py-2 rounded ${
                view === "admin"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 dark:bg-gray-700 dark:text-gray-200"
              }`}
            >
              Admin
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="bg-gray-700 dark:bg-gray-300 dark:text-gray-900 text-white px-4 py-2 rounded"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {view === "user" && <BookList />}
          {view === "admin" && <AdminPanel />}
        </main>
      </div>
    </div>
  );
}

export default App;


// src/components/LandingPage.js
import React from "react";

export default function LandingPage({ onSelect }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Welcome to the Library</h1>
      <div className="flex gap-4">
        <button
          onClick={() => onSelect("user")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
        >
          User
        </button>
        <button
          onClick={() => onSelect("admin")}
          className="bg-green-500 text-white px-6 py-3 rounded-lg"
        >
          Admin
        </button>
      </div>
    </div>
  );
}

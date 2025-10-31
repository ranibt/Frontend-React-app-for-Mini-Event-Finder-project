import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => onSearch(query);

  return (
    <div className="flex justify-center items-center my-6 gap-2 w-full">
      <input
        type="text"
        placeholder="Search by location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="p-2 border rounded-lg w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        🔍 Search
      </button>
    </div>
  );
}


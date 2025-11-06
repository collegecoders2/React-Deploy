import React from "react";
import "./styles/Header.css";
const Header = ({
  darkMode,
  setDarkMode,
  searchTerm,
  setSearchTerm,
  sortYear,
  setSortYear,
}) => (
  <header>
    {/* Logo / Title */}
    <div className="logo">
      <h1>🎬 Coders Movie</h1>
    </div>

    {/* Controls */}
    <div className="header-controls">
      <input
        type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={sortYear || ""}
        onChange={(e) => setSortYear(e.target.value)}
      >
        <option value="">Sort by Year</option>
        <option value="asc">Year Ascending</option>
        <option value="desc">Year Descending</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
          style={{ marginRight: 8 }}
        />
        Dark Mode
      </label>
    </div>
  </header>
);

export default Header;

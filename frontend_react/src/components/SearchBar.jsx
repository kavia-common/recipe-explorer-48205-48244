import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Search bar component used in the header for filtering recipes.
 *
 * @param {{ value: string, onChange: (value: string) => void }} props
 */
function SearchBar({ value, onChange }) {
  const handleChange = (event) => {
    onChange(event.target.value);
  };

  return (
    <div className="search-bar" role="search">
      <div className="search-icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" focusable="false">
          <path
            fill="currentColor"
            d="M11.742 10.344l3.104 3.105a1 1 0 01-1.414 1.414l-3.105-3.104a6 6 0 111.415-1.415zM7 11a4 4 0 100-8 4 4 0 000 8z"
          />
        </svg>
      </div>
      <input
        className="search-input"
        type="search"
        placeholder="Search recipes by name or description…"
        value={value}
        onChange={handleChange}
        aria-label="Search recipes"
      />
      <span className="search-kbd" aria-hidden="true">
        /
      </span>
    </div>
  );
}

export default SearchBar;

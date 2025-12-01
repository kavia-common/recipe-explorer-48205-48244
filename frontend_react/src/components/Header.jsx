import React from 'react';
import SearchBar from './SearchBar';
import { oceanTheme } from '../theme';

/**
 * PUBLIC_INTERFACE
 * Header component with app branding and centered search input.
 *
 * @param {{query: string, onSearchChange: (value: string) => void}} props
 */
function Header({ query, onSearchChange }) {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <div className="app-header-top">
          <div className="app-brand">
            <div
              className="app-brand-badge"
              aria-hidden="true"
            >
              R
            </div>
            <div className="app-brand-text">
              <h1 className="app-title">Recipe Explorer</h1>
              <p className="app-subtitle">
                Browse curated recipes with a modern {oceanTheme.name} look.
              </p>
            </div>
          </div>
        </div>
        <div className="app-header-search">
          <SearchBar
            value={query}
            onChange={onSearchChange}
          />
        </div>
      </div>
    </header>
  );
}

export default Header;

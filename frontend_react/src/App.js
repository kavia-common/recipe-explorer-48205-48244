import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import './index.css';
import { fetchRecipes, fetchRecipeById } from './api/api';
import mockRecipes from './data/mockRecipes.json';
import Header from './components/Header';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetailModal from './components/RecipeDetailModal';

/**
 * Shape of a recipe object used in the app.
 * This matches both the mock data and expected backend fields where possible.
 * @typedef {Object} Recipe
 * @property {string|number} id
 * @property {string} title
 * @property {string} description
 * @property {string} [summary]
 * @property {string} image
 * @property {number|string} cookTime
 * @property {number|string} [prepTime]
 * @property {string[]} [ingredients]
 * @property {string[]} [steps]
 * @property {Object} [nutrition]
 */

// PUBLIC_INTERFACE
function App() {
  const [recipes, setRecipes] = useState(/** @type {Recipe[]} */ (mockRecipes));
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);
  const [error, setError] = useState('');

  // Load recipes from backend if configured, otherwise use mock data.
  useEffect(() => {
    let didCancel = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await fetchRecipes();
        if (!didCancel && Array.isArray(data) && data.length > 0) {
          setRecipes(data);
        }
      } catch (err) {
        // Swallow error but store message for UI
        if (!didCancel) {
          setError('Unable to load recipes from server. Showing sample recipes.');
          setRecipes(mockRecipes);
        }
      } finally {
        if (!didCancel) {
          setLoading(false);
          setInitialLoaded(true);
        }
      }
    };

    load();

    return () => {
      didCancel = true;
    };
  }, []);

  const handleSearchChange = async (value) => {
    setQuery(value);

    // Always apply client-side filter on currently loaded list
    const trimmed = value.trim();
    if (!trimmed) {
      // For simplicity, we keep the original loaded data (server or mock).
      return;
    }

    // Try server-powered search if backend exists; otherwise rely on client-side filter.
    try {
      const data = await fetchRecipes(trimmed);
      if (Array.isArray(data) && data.length > 0) {
        setRecipes(data);
      }
    } catch (err) {
      // If search fails, ignore and just use client-side filtering below via filteredRecipes.
    }
  };

  const handleCardClick = async (recipe) => {
    setSelectedRecipe(recipe);
    // If backend is available, attempt to hydrate with full details by ID
    try {
      const detailed = await fetchRecipeById(recipe.id);
      if (detailed && detailed.id !== undefined) {
        setSelectedRecipe(detailed);
      }
    } catch (err) {
      // Ignore if details fetch fails; keep current data
    }
  };

  const handleCloseModal = () => {
    setSelectedRecipe(null);
  };

  const filteredRecipes = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return recipes;

    return recipes.filter((r) => {
      const title = (r.title || '').toLowerCase();
      const desc = (r.description || r.summary || '').toLowerCase();
      return title.includes(trimmed) || desc.includes(trimmed);
    });
  }, [recipes, query]);

  const showEmptyState = !loading && initialLoaded && filteredRecipes.length === 0;

  return (
    <div className="app-root">
      <Header
        query={query}
        onSearchChange={handleSearchChange}
      />
      <main className="app-main" aria-live="polite">
        {loading && (
          <div className="status-message" role="status">
            Loading recipes...
          </div>
        )}
        {!loading && error && (
          <div className="status-message status-message--error" role="alert">
            {error}
          </div>
        )}
        {showEmptyState && (
          <div className="status-message" role="status">
            No recipes match your search. Try a different keyword.
          </div>
        )}
        {!loading && !showEmptyState && (
          <RecipeGrid
            recipes={filteredRecipes}
            onSelect={handleCardClick}
          />
        )}
      </main>
      <RecipeDetailModal
        recipe={selectedRecipe}
        isOpen={!!selectedRecipe}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;

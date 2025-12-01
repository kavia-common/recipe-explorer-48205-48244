import { getApiBaseUrl } from '../theme';
import mockRecipes from '../data/mockRecipes.json';

/**
 * INTERNAL helper to build a URL relative to the configured API base.
 * Returns null if no base URL has been configured.
 */
function buildUrl(path) {
  const base = getApiBaseUrl();
  if (!base) return null;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

/**
 * PUBLIC_INTERFACE
 * Fetches recipes from the backend if an API base URL is configured.
 * If no API base is available, this resolves with mock data instead.
 *
 * @param {string} [query] Optional search query to send as a `?query=` parameter.
 * @returns {Promise<Array>} Promise resolving to an array of recipe objects.
 */
export async function fetchRecipes(query) {
  const url = buildUrl('/recipes');
  if (!url) {
    // No backend configured – use mock data immediately.
    return Promise.resolve(mockRecipes);
  }

  const searchParam = query ? `?query=${encodeURIComponent(query)}` : '';
  const target = `${url}${searchParam}`;

  const response = await fetch(target, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch recipes: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : mockRecipes;
}

/**
 * PUBLIC_INTERFACE
 * Attempts to fetch a single recipe by ID from the backend if configured.
 * If no backend is configured, this function searches the local mock data.
 *
 * @param {string|number} id Recipe identifier.
 * @returns {Promise<Object|null>} Promise resolving to a recipe object or null.
 */
export async function fetchRecipeById(id) {
  const url = buildUrl(`/recipes/${encodeURIComponent(id)}`);
  if (!url) {
    const recipe = mockRecipes.find((r) => String(r.id) === String(id));
    return Promise.resolve(recipe || null);
  }

  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch recipe: ${response.status}`);
  }

  const data = await response.json();
  return data || null;
}

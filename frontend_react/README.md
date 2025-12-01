# Recipe Explorer – React Frontend

This container hosts the Recipe Explorer UI: a modern, responsive React app for browsing, searching, and viewing rich recipe details.

## Features

- Ocean Professional theme (blue + amber accents, soft gradients, rounded corners)
- Sticky header with app branding and centered search bar
- Responsive grid of recipe cards (image, title, summary, cook time, favorite placeholder)
- Detail modal with:
  - Large hero image
  - Ingredients list
  - Step-by-step instructions
  - Optional nutrition information
- Loading, empty, and error states
- Keyboard accessible:
  - Cards focusable and activatable via `Enter` / `Space`
  - Detail modal supports `ESC` to close and traps focus while open

## API configuration

By default, the app loads a small set of sample recipes from `src/data/mockRecipes.json` so it works even without a backend.

If a backend is available, you can configure it using the existing environment variables (do **not** rename or add new keys):

- `REACT_APP_API_BASE`
- `REACT_APP_BACKEND_URL`

The app will use:

1. `REACT_APP_API_BASE` if set and non-empty, otherwise
2. `REACT_APP_BACKEND_URL` if set and non-empty, otherwise
3. Fall back to mock data

Expected backend endpoints (if provided):

- `GET /recipes` – return an array of recipes
- `GET /recipes?query=<q>` – server-side filtered recipes (optional)
- `GET /recipes/:id` – detailed recipe data by ID (optional)

> Note: When these environment variables are empty, the app gracefully falls back to mock data with no network calls.

## Running locally

From the `frontend_react` directory:

```bash
npm install
npm start
```

The app will be available on port `3000` by default (e.g., `http://localhost:3000`), managed by the surrounding environment.

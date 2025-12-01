import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Card component representing a single recipe in the grid.
 *
 * @param {{ recipe: any, onSelect: (recipe: any) => void }} props
 */
function RecipeCard({ recipe, onSelect }) {
  const handleClick = () => {
    onSelect(recipe);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(recipe);
    }
  };

  const cookMinutes = recipe.cookTime || recipe.cook_time || recipe.time;
  const summary = recipe.summary || recipe.description;

  return (
    <article
      className="recipe-card"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={`View details for ${recipe.title}`}
    >
      <div className="recipe-card-image-wrapper">
        <img
          className="recipe-card-image"
          src={recipe.image}
          alt={recipe.title ? `Recipe for ${recipe.title}` : 'Recipe image'}
        />
        <div className="recipe-card-image-overlay" />
        {cookMinutes && (
          <div className="recipe-card-time">
            <span className="recipe-card-time-icon" aria-hidden="true">
              ⏱
            </span>
            <span>{cookMinutes} min</span>
          </div>
        )}
        <button
          type="button"
          className="recipe-card-favorite"
          aria-label="Mark as favorite (placeholder)"
          onClick={(e) => e.stopPropagation()}
        >
          ♥
        </button>
      </div>
      <div className="recipe-card-body">
        <h2 className="recipe-card-title">{recipe.title}</h2>
        {summary && (
          <p className="recipe-card-description">
            {summary.length > 90 ? `${summary.slice(0, 87)}…` : summary}
          </p>
        )}
        <div className="recipe-card-meta">
          <span className="recipe-card-meta-pill">View details</span>
          {recipe.prepTime && (
            <span>Prep {recipe.prepTime} min</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default RecipeCard;

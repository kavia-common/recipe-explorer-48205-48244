import React from 'react';
import RecipeCard from './RecipeCard';

/**
 * PUBLIC_INTERFACE
 * Grid layout of recipe cards.
 *
 * @param {{ recipes: Array, onSelect: (recipe: any) => void }} props
 */
function RecipeGrid({ recipes, onSelect }) {
  return (
    <section
      className="recipe-grid"
      aria-label="Recipe results"
    >
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}

export default RecipeGrid;

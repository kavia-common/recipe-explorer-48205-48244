import React, { useEffect, useRef } from 'react';

/**
 * PUBLIC_INTERFACE
 * Modal showing detailed recipe information including ingredients,
 * steps, and nutritional info.
 *
 * @param {{ recipe: any, isOpen: boolean, onClose: () => void }} props
 */
function RecipeDetailModal({ recipe, isOpen, onClose }) {
  const surfaceRef = useRef(null);
  const previouslyFocusedRef = useRef(null);

  // Manage focus trapping and ESC key handling
  useEffect(() => {
    if (!isOpen) return undefined;

    previouslyFocusedRef.current = document.activeElement;

    const surface = surfaceRef.current;
    if (surface) {
      const focusable = surface.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable) {
        focusable.focus();
      } else {
        surface.focus();
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      } else if (event.key === 'Tab') {
        // Simple focus trap
        const focusableElements = surface.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      if (previouslyFocusedRef.current && previouslyFocusedRef.current.focus) {
        previouslyFocusedRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || !recipe) {
    return null;
  }

  const cookMinutes = recipe.cookTime || recipe.cook_time || recipe.time;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const ingredients = Array.isArray(recipe.ingredients)
    ? recipe.ingredients
    : [];
  const steps = Array.isArray(recipe.steps) ? recipe.steps : [];
  const nutritionEntries = recipe.nutrition
    ? Object.entries(recipe.nutrition)
    : [];

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={handleBackdropClick}
    >
      <section
        className="modal-surface"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
        aria-describedby="recipe-modal-description"
        ref={surfaceRef}
      >
        <header className="modal-header">
          <div className="modal-title-group">
            <h2 id="recipe-modal-title" className="modal-title">
              {recipe.title}
            </h2>
            <p id="recipe-modal-description" className="modal-subtitle">
              {recipe.summary || recipe.description || 'Detailed recipe view'}
            </p>
          </div>
          <button
            type="button"
            className="modal-close-button"
            onClick={onClose}
          >
            <span className="modal-close-icon" aria-hidden="true">
              ✕
            </span>
            <span>Close</span>
          </button>
        </header>
        <div className="modal-body">
          <div className="modal-image-wrapper">
            <img
              src={recipe.image}
              alt={recipe.title ? `Close-up of ${recipe.title}` : 'Recipe'}
              className="modal-image"
            />
            <div className="modal-pill-row">
              {cookMinutes && (
                <div className="modal-pill modal-pill--accent">
                  <span aria-hidden="true">⏱</span>
                  <span>{cookMinutes} min cook</span>
                </div>
              )}
              {recipe.prepTime && (
                <div className="modal-pill">
                  <span aria-hidden="true">🔪</span>
                  <span>{recipe.prepTime} min prep</span>
                </div>
              )}
            </div>
          </div>
          <div className="modal-sections">
            <section className="modal-section" aria-label="Ingredients">
              <h3 className="modal-section-title">Ingredients</h3>
              {ingredients.length > 0 ? (
                <ul className="modal-list">
                  {ingredients.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="modal-list">
                  Ingredient details are not available for this recipe.
                </p>
              )}
            </section>

            <section className="modal-section" aria-label="Steps">
              <h3 className="modal-section-title">Steps</h3>
              {steps.length > 0 ? (
                <ol className="modal-steps">
                  {steps.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ol>
              ) : (
                <p className="modal-list">
                  Step-by-step instructions are not available. Please refer to
                  the full recipe source if provided.
                </p>
              )}
            </section>

            <section className="modal-section" aria-label="Nutrition">
              <h3 className="modal-section-title">Nutrition</h3>
              {nutritionEntries.length > 0 ? (
                <div className="modal-nutrition-grid">
                  {nutritionEntries.map(([label, value]) => (
                    <div
                      className="modal-nutrition-item"
                      key={label}
                    >
                      <div className="modal-nutrition-label">{label}</div>
                      <div className="modal-nutrition-value">{value}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="modal-list">
                  Nutritional information is not available for this recipe.
                </p>
              )}
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}

export default RecipeDetailModal;

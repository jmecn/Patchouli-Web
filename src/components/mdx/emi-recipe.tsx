'use client';

import dynamic from 'next/dynamic';

const EmiRecipeInner = dynamic(
  () => import('./emi-recipe-inner').then((m) => m.EmiRecipeInner),
  {
    ssr: false,
    loading: () => <div className="fg-emi-recipe fg-emi-recipe-loading">Loading recipe…</div>,
  },
);

export function EmiRecipe({ recipeId }: { recipeId: string }) {
  return <EmiRecipeInner recipeId={recipeId} />;
}

export function RecipeFallback({ recipeId }: { recipeId: string }) {
  return (
    <div className="fg-recipe-fallback">
      <p>
        Recipe preview unavailable: <code>{recipeId}</code>
      </p>
    </div>
  );
}

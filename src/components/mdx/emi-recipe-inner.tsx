'use client';

import { useEffect, useRef } from 'react';
import { EmiRecipeRenderer } from 'emi-recipe-renderer';
import 'emi-recipe-renderer/style.css';
import { getSiteConfig } from '@/lib/site-config';

function emiBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_EMI_DIR) {
    return process.env.NEXT_PUBLIC_EMI_DIR.replace(/\/$/, '');
  }
  const cfg = getSiteConfig();
  return cfg.basePath.replace(/\/field-guide\/?$/, '') + '/emi';
}

export function EmiRecipeInner({ recipeId }: { recipeId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }
    let cancelled = false;
    void (async () => {
      const baseUrl = emiBaseUrl();
      if (cancelled) {
        return;
      }
      try {
        await EmiRecipeRenderer.mountElement(node, {
          recipeId,
          baseUrl,
        });
      } catch {
        node.replaceChildren();
        const fallback = document.createElement('p');
        fallback.textContent = `Recipe preview unavailable: ${recipeId}`;
        node.append(fallback);
      }
    })();
    return () => {
      cancelled = true;
      node.replaceChildren();
    };
  }, [recipeId]);

  return <div className="fg-emi-recipe" ref={ref} data-recipe-id={recipeId} />;
}

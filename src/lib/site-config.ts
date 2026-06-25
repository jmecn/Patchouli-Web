import siteConfig from '../../site-config.json';

export type SiteConfig = typeof siteConfig;

export function getSiteConfig(): SiteConfig {
  return siteConfig;
}

export function recipeBookItemUrl(itemId: string): string {
  const base = siteConfig.recipeBookBase.replace(/\/$/, '');
  return `${base}?item=${encodeURIComponent(itemId)}`;
}

export function recipeBookTagUrl(tagId: string): string {
  const base = siteConfig.recipeBookBase.replace(/\/$/, '');
  const normalized = tagId.startsWith('#') ? tagId.slice(1) : tagId;
  return `${base}?tag=${encodeURIComponent(normalized)}`;
}

export function assetUrl(relativePath: string): string {
  const base = siteConfig.basePath.replace(/\/$/, '');
  const clean = relativePath.replace(/^\/+/, '');
  if (clean.startsWith('modern/field-guide/')) {
    return `/${clean}`;
  }
  return `${base}/${clean}`;
}

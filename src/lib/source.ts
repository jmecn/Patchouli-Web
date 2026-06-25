import { createElement } from 'react';
import { loader } from 'fumadocs-core/source';
import * as collections from '../../.source/server';
import localesFile from '../../locales.json';
import { PatchouliIcon } from './patchouli-icon';

type DocsCollection = {
  toFumadocsSource: () => Parameters<typeof loader>[0]['source'];
};

function sanitizeId(locale: string): string {
  return locale.replace(/[^a-zA-Z0-9_]/g, '_');
}

function getCollection(locale: string): DocsCollection {
  const key = sanitizeId(locale);
  const collection = (collections as Record<string, DocsCollection>)[key];
  if (!collection) {
    throw new Error(`Missing fumadocs collection for locale: ${locale}`);
  }
  return collection;
}

const cache = new Map<string, ReturnType<typeof loader>>();

export function getSource(locale: string) {
  const cached = cache.get(locale);
  if (cached) {
    return cached;
  }
  const source = loader({
    baseUrl: `/${locale}`,
    source: getCollection(locale).toFumadocsSource(),
    icon: (icon) =>
      icon
        ? createElement(PatchouliIcon, { icon, className: 'fg-sidebar-icon' })
        : undefined,
  });
  cache.set(locale, source as ReturnType<typeof loader>);
  return source;
}

export function getLocales(): readonly string[] {
  return localesFile.locales;
}

export function getDefaultLocale(): string {
  return localesFile.defaultLocale;
}

export function getAllPages() {
  const params: { lang: string; slug: string[] }[] = [];
  for (const lang of getLocales()) {
    const source = getSource(lang);
    for (const page of source.getPages()) {
      params.push({ lang, slug: page.slugs });
    }
  }
  return params;
}

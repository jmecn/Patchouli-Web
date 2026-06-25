'use client';

import Fuse from 'fuse.js';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { getSiteConfig } from '@/lib/site-config';

type SearchRow = {
  entry: string;
  url: string;
  content: string;
};

/** `./getting_started/foo.html` → `/en_us/getting_started/foo` (basePath applied by Next). */
function searchResultHref(url: string, locale: string): string {
  const path = url.replace(/^\.\//, '').replace(/\.html$/i, '');
  return `/${locale}/${path}`;
}

export function SearchPanel({ locale, initialQuery = '' }: { locale: string; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [rows, setRows] = useState<SearchRow[]>([]);
  const [results, setResults] = useState<SearchRow[]>([]);
  const router = useRouter();
  const base = getSiteConfig().basePath;

  useEffect(() => {
    void fetch(`${base}/${locale}/search_index.json`)
      .then((r) => r.json())
      .then((data: SearchRow[]) => setRows(data))
      .catch(() => setRows([]));
  }, [base, locale]);

  const fuse = useMemo(
    () =>
      new Fuse(rows, {
        keys: ['content', 'entry'],
        includeScore: true,
        threshold: 0.1,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [rows],
  );

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const seen = new Set<string>();
    setResults(
      fuse
        .search(query)
        .map((r) => r.item)
        .filter((item) => {
          if (seen.has(item.url)) {
            return false;
          }
          seen.add(item.url);
          return true;
        })
        .slice(0, 50),
    );
  }, [query, fuse]);

  return (
    <div className="fg-search">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(`/${locale}/search?q=${encodeURIComponent(query)}`);
        }}
      >
        <input
          id="search-box"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search field guide…"
          aria-label="Search"
        />
      </form>
      <ul id="results" className="fg-search-results">
        {query && results.length === 0 ? <li>No results found.</li> : null}
        {results.map((r) => (
          <li key={r.url}>
            <Link href={searchResultHref(r.url, locale)}>{r.entry}</Link>
            <p>{r.content.slice(0, 240)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

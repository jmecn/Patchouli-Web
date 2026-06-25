'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { PatchouliIcon } from '@/lib/patchouli-icon';

type CategoryCard = {
  id: string;
  name: string;
  description?: string;
};

type EntryCard = {
  id: string;
  name: string;
  icon?: string;
};

export function PatchouliCategoryCard({ categories }: { categories: CategoryCard[] }) {
  const params = useParams<{ lang: string }>();
  const lang = params?.lang ?? 'en_us';

  return (
    <div className="fg-card-grid">
      {categories.map((cat) => (
        <Link key={cat.id} href={`/${lang}/${cat.id}`} className="fg-card fg-card-category" prefetch={false}>
          <div className="fg-card-body">
            <h3 className="fg-card-title">{cat.name}</h3>
            {cat.description ? <p className="fg-card-desc">{cat.description}</p> : null}
          </div>
        </Link>
      ))}
    </div>
  );
}

export function PatchouliEntryCard({ entries }: { entries: EntryCard[] }) {
  const pathname = usePathname();

  return (
    <div className="fg-card-grid">
      {entries.map((entry) => (
        <Link
          key={entry.id}
          href={`${pathname}/${entry.id}`}
          className="fg-card fg-card-entry"
          prefetch={false}
        >
          {entry.icon ? <PatchouliIcon icon={entry.icon} /> : null}
          <span className="fg-card-title">{entry.name}</span>
        </Link>
      ))}
    </div>
  );
}

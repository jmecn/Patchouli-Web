'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { recipeBookItemUrl, recipeBookTagUrl } from '@/lib/site-config';

type SpotlightItem = {
  kind: 'item' | 'tag';
  id: string;
  name?: string;
  icon?: string;
  iconStyle?: string;
  icons?: { src: string; style?: string }[];
  emiTagId?: string;
};

export function PatchouliSpotlight({
  title,
  items,
}: {
  title?: string;
  items: SpotlightItem[];
}) {
  return (
    <div className="fg-spotlight">
      {title ? <h3 className="fg-spotlight-title">{title}</h3> : null}
      <div className="fg-spotlight-items">
        {items.map((item) => (
          <SpotlightItemView key={`${item.kind}:${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}

function SpotlightItemView({ item }: { item: SpotlightItem }) {
  const href =
    item.kind === 'tag' ? recipeBookTagUrl(item.id) : recipeBookItemUrl(item.id);
  const label = item.name ?? item.id;

  return (
    <Link href={href} className="fg-spotlight-item" prefetch={false}>
      {item.icon ? (
        <img
          src={item.icon}
          alt=""
          className="fg-spotlight-icon"
          style={parseIconStyle(item.iconStyle)}
        />
      ) : null}
      <span>{label}</span>
    </Link>
  );
}

function parseIconStyle(style?: string): CSSProperties | undefined {
  if (!style) {
    return undefined;
  }
  const out: Record<string, string> = {};
  for (const part of style.split(';')) {
    const [k, v] = part.split(':').map((s) => s.trim());
    if (k && v) {
      out[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
    }
  }
  return out as CSSProperties;
}

export function TagPanel({ tagId, members }: { tagId: string; members?: string[] }) {
  return (
    <div className="fg-tag-panel">
      <Link href={recipeBookTagUrl(tagId)} className="fg-tag-link">
        #{tagId}
      </Link>
      {members?.length ? (
        <ul className="fg-tag-members">
          {members.map((id) => (
            <li key={id}>
              <Link href={recipeBookItemUrl(id)} prefetch={false}>
                {id}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

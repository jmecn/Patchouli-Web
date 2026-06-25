'use client';

import type { ReactNode } from 'react';

const VARIANT_CLASS: Record<string, string> = {
  item: 'fg-color-item',
  thing: 'fg-color-thing',
  l: 'fg-color-link',
  link: 'fg-color-link',
};

/** Vanilla / heating tooltip palette (aligns with legacy Field Guide CSS). */
const MINECRAFT_CLASS: Record<string, string> = {
  '#aaaaaa': 'minecraft-gray',
  '#aa0000': 'minecraft-dark-red',
  '#ff5555': 'minecraft-red',
  '#ffaa00': 'minecraft-gold',
  '#ffff55': 'minecraft-yellow',
  '#ffdd00': 'minecraft-yellow',
};

function patchouliColorClass(hex: string): string | undefined {
  return MINECRAFT_CLASS[hex.toLowerCase()];
}

export function Color({
  hex,
  variant,
  children,
  className,
}: {
  hex?: string;
  variant?: string;
  children?: ReactNode;
  className?: string;
}) {
  if (hex) {
    const minecraft = patchouliColorClass(hex);
    if (minecraft) {
      return <span className={`fg-patchouli-color ${minecraft} ${className ?? ''}`.trim()}>{children}</span>;
    }
    return (
      <span style={{ color: hex }} className={`fg-patchouli-color ${className ?? ''}`.trim()}>
        {children}
      </span>
    );
  }
  const cls = variant ? VARIANT_CLASS[variant] : undefined;
  return <span className={cls}>{children}</span>;
}

export function Tooltip({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <span className="fg-tooltip" title={title}>
      {children}
    </span>
  );
}

export function KeyBind({ id, hex }: { id: string; hex?: string }) {
  const label = id.replace(/^key\./, '').replace(/_/g, ' ');
  const kbd = <kbd className="fg-keybind">{label}</kbd>;
  if (hex) {
    return <span style={{ color: hex }}>{kbd}</span>;
  }
  return kbd;
}

export function Muted({ tooltip, children }: { tooltip?: string; children?: ReactNode }) {
  return (
    <p className="fg-muted" title={tooltip}>
      {children}
    </p>
  );
}

export function UnsupportedPage({ type, reason }: { type: string; reason?: string }) {
  return (
    <div className="fg-unsupported" data-type={type}>
      <strong>Unsupported page type:</strong> {type}
      {reason ? ` (${reason})` : null}
    </div>
  );
}

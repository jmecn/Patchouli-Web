import { assetUrl } from '@/lib/site-config';

export const MISSING_ICON_ID = 'minecraft_web_export:missing_icon';

/** Resolve Patchouli icon strings to a renderable atlas id or image URL. */
export function resolvePatchouliIcon(icon: string): { kind: 'atlas'; id: string } | { kind: 'img'; src: string } {
  if (!icon) {
    return { kind: 'atlas', id: MISSING_ICON_ID };
  }
  if (icon.includes('.png') || icon.includes('textures/')) {
    if (icon.startsWith('http://') || icon.startsWith('https://') || icon.startsWith('/')) {
      return { kind: 'img', src: icon };
    }
    const colon = icon.indexOf(':');
    if (colon > 0) {
      const ns = icon.slice(0, colon);
      const rel = icon.slice(colon + 1);
      return { kind: 'img', src: assetUrl(`assets/${ns}/${rel}`) };
    }
    return { kind: 'img', src: assetUrl(icon) };
  }
  return { kind: 'atlas', id: icon };
}

export function PatchouliIcon({ icon, className }: { icon: string; className?: string }) {
  const resolved = resolvePatchouliIcon(icon);
  if (resolved.kind === 'img') {
    return (
      <img
        src={resolved.src}
        alt=""
        className={className ?? 'fg-card-icon'}
        width={32}
        height={32}
        loading="lazy"
      />
    );
  }
  return (
    <span
      className={`field-guide-icon-atlas ${className ?? 'fg-card-icon-atlas'}`.trim()}
      data-item={resolved.id}
      aria-hidden
    />
  );
}

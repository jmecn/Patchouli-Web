'use client';

import type { ImgHTMLAttributes } from 'react';
import { useState } from 'react';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';

export type PatchouliImageAlign = 'left' | 'center' | 'right';

/** Default intrinsic size for Patchouli book GUI art (CSS scales down via .fg-image img). */
const PATCHOULI_BOOK_IMAGE_SIZE = 256;

function imageAlignClass(align?: PatchouliImageAlign): string {
  if (align === 'left') {
    return ' fg-image-align-left';
  }
  if (align === 'right') {
    return ' fg-image-align-right';
  }
  return '';
}

/** Markdown / HTML `<img>` → Fumadocs {@link ImageZoom}. */
export function MdxZoomImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  const src = typeof props.src === 'string' ? props.src : undefined;
  if (!src) {
    return null;
  }
  const width = props.width != null ? Number(props.width) : 800;
  const height = props.height != null ? Number(props.height) : 600;
  return (
    <span className="fg-md-image">
      <ImageZoom
        src={src}
        alt={props.alt ?? ''}
        width={width}
        height={height}
        loading="lazy"
      />
    </span>
  );
}

export function PatchouliImage({
  images,
  border,
  align,
  width = PATCHOULI_BOOK_IMAGE_SIZE,
  height = PATCHOULI_BOOK_IMAGE_SIZE,
}: {
  images: string[];
  border?: boolean;
  align?: PatchouliImageAlign;
  width?: number;
  height?: number;
}) {
  const [index, setIndex] = useState(0);
  if (!images?.length) {
    return null;
  }
  const src = images[index] ?? images[0];
  return (
    <figure
      className={`fg-image${border ? ' fg-image-border' : ''}${imageAlignClass(align)}`}
    >
      <ImageZoom src={src} alt="" width={width} height={height} loading="lazy" />
      {images.length > 1 ? (
        <div className="fg-image-nav">
          <button type="button" onClick={() => setIndex((i) => (i + images.length - 1) % images.length)}>
            ‹
          </button>
          <span>
            {index + 1} / {images.length}
          </span>
          <button type="button" onClick={() => setIndex((i) => (i + 1) % images.length)}>
            ›
          </button>
        </div>
      ) : null}
    </figure>
  );
}

export function PatchouliEntity({
  src,
  width = 256,
  height = 256,
  alt,
}: {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
}) {
  return (
    <figure className="fg-entity">
      <ImageZoom
        src={src}
        width={width}
        height={height}
        alt={alt ?? 'Entity'}
        loading="lazy"
      />
    </figure>
  );
}

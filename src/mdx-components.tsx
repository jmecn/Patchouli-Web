import type { HTMLAttributes, ImgHTMLAttributes } from 'react';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Color, KeyBind, Muted, Tooltip, UnsupportedPage } from '@/components/mdx/text';
import { EmiRecipe, RecipeFallback } from '@/components/mdx/emi-recipe';
import { PatchouliSpotlight, TagPanel } from '@/components/mdx/spotlight';
import { PatchouliEntity, PatchouliImage, MdxZoomImage } from '@/components/mdx/media';
import { MultiblockGlbViewer, PatchouliMultiblock } from '@/components/mdx/multiblock';
import {
  PatchouliQuest,
  PatchouliRelations,
  PatchouliTable,
} from '@/components/mdx/patchouli-blocks';
import { PatchouliCategoryCard, PatchouliEntryCard } from '@/components/mdx/navigation-cards';

/** HTML `class` from legacy MDX → React `className`. */
function MdxSpan({
  class: htmlClass,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { class?: string }) {
  return <span className={className ?? htmlClass} {...props} />;
}

/** Markdown / HTML `<img>` with Fumadocs click-to-zoom. */
function MdxImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <MdxZoomImage {...props} />;
}

export function getMDXComponents(): MDXComponents {
  return {
    ...defaultMdxComponents,
    img: MdxImage,
    span: MdxSpan,
    Color,
    Tooltip,
    KeyBind,
    Muted,
    UnsupportedPage,
    EmiRecipe,
    RecipeFallback,
    PatchouliSpotlight,
    TagPanel,
    PatchouliImage,
    PatchouliEntity,
    PatchouliMultiblock,
    MultiblockGlbViewer,
    PatchouliTable,
    PatchouliRelations,
    PatchouliQuest,
    PatchouliCategoryCard,
    PatchouliEntryCard,
  };
}

export const mdxComponents = getMDXComponents();

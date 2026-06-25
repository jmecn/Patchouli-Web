import type { MDXContent } from 'mdx/types';
import type { TOCItemType } from 'fumadocs-core/toc';
import { notFound } from 'next/navigation';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { getSource, getAllPages } from '@/lib/source';
import { EntryComments } from '@/components/giscus/EntryComments';
import { getMDXComponents } from '@/mdx-components';

export default async function Page({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;
  let source;
  try {
    source = getSource(lang);
  } catch {
    notFound();
  }

  const page = source.getPage(slug);
  if (!page) {
    notFound();
  }

  const data = page.data as typeof page.data & {
    body: MDXContent;
    entryId?: string;
    seoTitle?: string;
    toc?: TOCItemType[];
  };
  const MDX = data.body;
  const entryId = data.entryId;

  return (
    <DocsPage toc={data.toc}>
      <DocsTitle>{data.title}</DocsTitle>
      {data.description ? <DocsDescription>{data.description}</DocsDescription> : null}
      <DocsBody>
        <MDX components={getMDXComponents()} />
        {entryId ? <EntryComments locale={lang} /> : null}
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return getAllPages();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug?: string[] }>;
}) {
  const { lang, slug } = await params;
  try {
    const source = getSource(lang);
    const page = source.getPage(slug);
    if (!page) {
      return {};
    }
    const seoTitle = (page.data as { seoTitle?: string }).seoTitle;
    return {
      title: seoTitle ?? page.data.title,
      description: page.data.description,
    };
  } catch {
    return {};
  }
}

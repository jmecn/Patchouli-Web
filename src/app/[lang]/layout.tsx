import type { ReactNode } from 'react';
import Link from 'next/link';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { getSiteConfig } from '@/lib/site-config';
import { getSource, getLocales } from '@/lib/source';

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const cfg = getSiteConfig();
  let pageTree;
  try {
    pageTree = getSource(lang).pageTree;
  } catch {
    pageTree = { name: cfg.brand.name, children: [] };
  }

  const locales = getLocales();
  void locales; // reserved for multi-locale nav (decision #15)

  return (
    <DocsLayout
      tree={pageTree}
      nav={{
        title: cfg.brand.name,
        url: `/${lang}`,
        children: (
          <Link
            href={`/${lang}/search`}
            className="text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
          >
            Search
          </Link>
        ),
      }}
      searchToggle={{ enabled: false }}
    >
      {children}
    </DocsLayout>
  );
}

export function generateStaticParams() {
  return getLocales().map((lang) => ({ lang }));
}

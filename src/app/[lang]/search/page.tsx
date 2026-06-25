import { DocsBody, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { SearchPanel } from '@/components/search/SearchPanel';
import { getLocales } from '@/lib/source';

export const dynamic = 'force-static';

export default async function SearchPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <DocsPage>
      <DocsTitle>Search</DocsTitle>
      <DocsBody>
        <SearchPanel locale={lang} initialQuery="" />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return getLocales().map((lang) => ({ lang }));
}

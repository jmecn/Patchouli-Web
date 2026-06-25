'use client';

import Giscus from '@giscus/react';
import { useTheme } from 'next-themes';
import { getSiteConfig } from '@/lib/site-config';

const GISCUS_LANG: Record<string, string> = {
  en_us: 'en',
  zh_cn: 'zh-CN',
  zh_tw: 'zh-TW',
  de_de: 'de',
  fr_fr: 'fr',
  ja_jp: 'ja',
  ko_kr: 'ko',
  pt_br: 'pt',
  ru_ru: 'ru',
};

export function EntryComments({ locale }: { locale: string }) {
  const { resolvedTheme } = useTheme();
  const cfg = getSiteConfig().giscus;

  return (
    <section className="fg-comments" id="comments">
      <Giscus
        repo={cfg.repo as `${string}/${string}`}
        repoId={cfg.repoId}
        category={cfg.category}
        categoryId={cfg.categoryId}
        mapping={cfg.mapping as 'pathname'}
        strict="1"
        reactionsEnabled="0"
        emitMetadata="0"
        inputPosition="bottom"
        theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        lang={GISCUS_LANG[locale] ?? 'en'}
        loading="lazy"
      />
    </section>
  );
}

import { redirect } from 'next/navigation';
import siteConfig from '../../site-config.json';

export default function Home() {
  redirect(`/${siteConfig.defaultLocale}`);
}

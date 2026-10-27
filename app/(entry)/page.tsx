import { HomePage } from '@/components/home-page';
import { LanguageRedirect } from '@/components/language-switch';
import { pageMetadata } from '@/lib/seo';
export const metadata = pageMetadata('en');
export default function EntryPage() {
  return <><LanguageRedirect /><HomePage locale="en" /></>;
}

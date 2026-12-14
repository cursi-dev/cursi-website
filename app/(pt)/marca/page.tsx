import { BrandPage } from '@/components/brand-page';
import { brandMetadata } from '@/lib/seo';

export const metadata = brandMetadata('pt-br');

export default function Page() {
  return <BrandPage locale="pt-br" />;
}

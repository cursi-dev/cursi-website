import { BrandPage } from '@/components/brand-page';
import { brandMetadata } from '@/lib/seo';

export const metadata = brandMetadata('en');

export default function Page() {
  return <BrandPage locale="en" />;
}

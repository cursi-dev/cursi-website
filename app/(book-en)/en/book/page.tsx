import { BookPage } from '@/components/book-page';
import { bookMetadata } from '@/lib/seo';

export const metadata = bookMetadata('en');

export default function Page() {
  return <BookPage locale="en" />;
}

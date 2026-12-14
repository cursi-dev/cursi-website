import { BookPage } from '@/components/book-page';
import { bookMetadata } from '@/lib/seo';

export const metadata = bookMetadata('pt-br');

export default function Page() {
  return <BookPage locale="pt-br" />;
}

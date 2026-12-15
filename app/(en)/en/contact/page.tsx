import { HelpPage, helpMetadata } from '@/components/help-page';

export const metadata = helpMetadata('en', 'contact');

export default function Page() {
  return <HelpPage locale="en" section="contact" />;
}

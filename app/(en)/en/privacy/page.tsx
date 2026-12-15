import { HelpPage, helpMetadata } from '@/components/help-page';

export const metadata = helpMetadata('en', 'privacy');

export default function Page() {
  return <HelpPage locale="en" section="privacy" />;
}

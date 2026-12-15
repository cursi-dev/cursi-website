import { HelpPage, helpMetadata } from '@/components/help-page';

export const metadata = helpMetadata('pt-br', 'privacy');

export default function Page() {
  return <HelpPage locale="pt-br" section="privacy" />;
}

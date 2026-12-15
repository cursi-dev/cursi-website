import { HelpPage, helpMetadata } from '@/components/help-page';

export const metadata = helpMetadata('pt-br', 'support');

export default function Page() {
  return <HelpPage locale="pt-br" section="support" />;
}

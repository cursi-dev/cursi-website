import type { Viewport } from 'next';
import { SiteDocument } from '@/components/site-document';

export const viewport: Viewport = { width: 'device-width', initialScale: 1, colorScheme: 'light dark' };

export default function LocalizedLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="pt-br">{children}</SiteDocument>;
}

import type { MetadataRoute } from 'next';
import { hashedAsset } from '@/lib/generated/assets.mjs';
import { site } from '@/lib/site';

export const dynamic = 'force-static';
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: site.name,
    short_name: site.name,
    start_url: '/',
    scope: '/',
    display: 'browser',
    background_color: '#f7f7f5',
    theme_color: '#1b1b1b',
    icons: [
      { src: hashedAsset('icons/icon-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: hashedAsset('icons/icon-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: hashedAsset('icons/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}

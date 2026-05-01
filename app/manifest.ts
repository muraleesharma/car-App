import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'HM Car Care',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#070707',
    theme_color: '#dc2626',
    icons: [
      {
        src: '/icon.png',
        sizes: '1024x1024',
        type: 'image/png'
      },
      {
        src: '/apple-icon.png',
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'maskable'
      }
    ]
  };
}

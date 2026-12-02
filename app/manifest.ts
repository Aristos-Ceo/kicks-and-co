import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Kicks and Co.',
    short_name: 'Kicks and Co.',
    description: 'A curated sneaker store: ten labels, one considered rotation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#101418',
    theme_color: '#c8ff2e',
    icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  };
}

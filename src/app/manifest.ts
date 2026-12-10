import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yuri Cardoso — Desenvolvedor Full Stack',
    short_name: 'Yuri Cardoso',
    description:
      'Portfólio de Yuri Cardoso, desenvolvedor full-stack em Fortaleza, CE. Aplicações web de ponta a ponta, IA aplicada e dados.',
    start_url: '/',
    display: 'standalone',
    background_color: '#110f17',
    theme_color: '#6d28d9',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}

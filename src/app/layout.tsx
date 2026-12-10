
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Russo_One, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Providers } from '@/components/providers';
import { cn } from '@/lib/utils';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

const russoOne = Russo_One({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-russo-one',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yuricardososmd.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Yuri Cardoso | Portfólio',
    template: '%s | Yuri Cardoso',
  },
  description:
    'Yuri Cardoso, desenvolvedor full-stack em Fortaleza, CE. Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços freelance e currículo.',
  openGraph: {
    type: 'website',
    siteName: 'Yuri Cardoso',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    url: '/',
    title: 'Yuri Cardoso | Desenvolvedor full-stack',
    description:
      'Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços e currículo.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yuri Cardoso — Desenvolvedor full-stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yuri Cardoso | Desenvolvedor full-stack',
    description:
      'Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços e currículo.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/icon-192.png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5fa' },
    { media: '(prefers-color-scheme: dark)', color: '#110f17' },
  ],
};

const themeInitScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){var l=localStorage.getItem('darkMode');t=l==='ativado'?'dark':l==='desativado'?'light':null;}var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';var c=d?'#110f17':'#f6f5fa';document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content',c);});var lang=localStorage.getItem('language');var p=/[?&]lang=(en|pt)/i.exec(window.location.search);if(p)lang=p[1].toLowerCase()==='en'?'en-US':'pt-BR';if(lang==='en-US'||lang==='pt-BR')r.lang=lang;}catch(e){}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yuri Cardoso',
  url: siteUrl,
  email: 'mailto:yu.cardoso10@gmail.com',
  jobTitle: 'Desenvolvedor Full Stack',
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidade Federal do Ceará' },
    { '@type': 'EducationalOrganization', name: 'Instituto Federal do Ceará' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Fortaleza',
    addressRegion: 'CE',
    addressCountry: 'BR',
  },
  sameAs: [
    'https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/',
    'https://github.com/YuriCardosoSMD',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        spaceGrotesk.variable,
        ibmPlexSans.variable,
        ibmPlexMono.variable,
        russoOne.variable,
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}


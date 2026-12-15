import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import type { HeroVisualMode, SocialLink } from '../types';

export const profile = {
  name: 'Yuri Cardoso',
  monogram: 'YC',
  email: 'yu.cardoso10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/',
  whatsapp: 'https://wa.me/5585996855241',
  whatsappDisplay: '(85) 99685-5241',
  github: 'https://github.com/YuriCardosoSMD?tab=repositories',
  city: 'Fortaleza, CE',
  heroVisual: 'schematic' as HeroVisualMode,
  photoUrl: '/assets/foto.jpeg',
  resumeUrl: '/curriculo-yuri-cardoso.pdf',
  // Para publicar a versão em inglês: coloque o PDF em public/ e troque null por '/resume-yuri-cardoso.pdf'.
  resumeUrlEn: null as string | null,
  demosRepoBase: 'https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io/tree/main/public/demos',
} as const;

export function getResumeUrl(language: 'pt-BR' | 'en-US'): string {
  return (language === 'en-US' && profile.resumeUrlEn) || profile.resumeUrl;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: { text: 'LinkedIn' },
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    id: 'github',
    label: { text: 'GitHub' },
    href: profile.github,
    icon: Github,
  },
  {
    id: 'whatsapp',
    label: { text: 'WhatsApp' },
    href: profile.whatsapp,
    icon: MessageCircle,
  },
  {
    id: 'email',
    label: { key: 'social.email' },
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
];

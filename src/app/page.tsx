import type { Metadata } from 'next';
import { HomeSections } from '@/components/sections/home-sections';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <HomeSections />;
}

'use client';

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { AssistantProvider } from '@/components/ai/assistant-context';
import { AudienceProvider } from '@/features/audience/AudienceProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { LanguageProvider } from '@/i18n/LanguageProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ThemeProvider>
          <LanguageProvider>
            <AudienceProvider>
              <AssistantProvider>{children}</AssistantProvider>
            </AudienceProvider>
          </LanguageProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}

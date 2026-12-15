import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md';
  showName?: boolean;
  nameClassName?: string;
  className?: string;
}

const badgeSizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
} as const;

const nameSizeClasses = {
  sm: 'text-sm sm:text-base',
  md: 'text-sm',
} as const;

export function Logo({
  size = 'md',
  showName = true,
  nameClassName,
  className,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        data-testid="logo-monogram"
        className={cn(
          'flex shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white dark:bg-brand-600',
          badgeSizeClasses[size],
        )}
      >
        {/* Mesmos contornos do favicon, para não baixar uma fonte só por duas letras. */}
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full" fill="currentColor">
          <path d="M20.12 37.28L11.38 20.29L17.64 20.29L23.09 31.51L28.54 20.29L34.80 20.29L26.06 37.28L26.06 43.39L20.12 43.39Z" />
          <path d="M52.63 38.60L52.63 43.06Q45.27 43.72 40.42 43.72Q37.18 43.72 35.66 42.20Q34.15 40.68 34.15 37.45L34.15 26.89Q34.15 23.42 35.71 21.85Q37.28 20.29 40.75 20.29L52.63 20.29L52.63 24.91L42.07 24.91Q40.09 24.91 40.09 26.89L40.09 37.45Q40.09 38.20 40.53 38.65Q40.98 39.10 41.67 39.10Q42.36 39.10 43.19 39.08Q44.01 39.06 44.90 39.03Q45.79 39 46.70 38.96Q47.61 38.93 49.04 38.83Q50.48 38.73 52.63 38.60Z" />
        </svg>
      </span>
      {showName && (
        <span
          className={cn(
            'font-sans font-semibold tracking-tight text-ink',
            nameSizeClasses[size],
            nameClassName,
          )}
        >
          {profile.name}
        </span>
      )}
    </span>
  );
}

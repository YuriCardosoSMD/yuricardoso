import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md';
  showName?: boolean;
  nameClassName?: string;
  className?: string;
}

const badgeSizeClasses = {
  sm: 'h-8 w-8 text-sm',
  md: 'h-9 w-9 text-base',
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
          'flex shrink-0 items-center justify-center rounded-lg bg-brand-700 font-logo leading-none tracking-[-0.04em] text-white dark:bg-brand-600',
          badgeSizeClasses[size],
        )}
      >
        <span className="translate-y-[0.5px]">{profile.monogram}</span>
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


'use client';
import { cn } from '@/lib/utils';

interface LoadingSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  lines?: number;
}

export function LoadingSkeleton({ variant = 'text', lines = 3, className, ...props }: LoadingSkeletonProps) {
  const baseStyles = 'animate-pulse bg-muted rounded';
  
  const variants = {
    text: 'h-4 w-full',
    circular: 'h-12 w-12 rounded-full',
    rectangular: 'h-16 w-full rounded-lg',
  };

  if (variant === 'text') {
    return (
      <div className={cn('space-y-2', className)} {...props} aria-busy="true" aria-label="Loading content">
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className={cn(baseStyles, variants.text, i === lines - 1 && 'w-3/4')} />
        ))}
      </div>
    );
  }

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} aria-busy="true" aria-label="Loading" />
  );
}

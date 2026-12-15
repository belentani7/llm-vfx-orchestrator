
'use client';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLAttributes<HTMLDivElement | HTMLButtonElement> {
  variant?: 'default' | 'elevated' | 'outlined' | 'glass';
  interactive?: boolean;
  loading?: boolean;
}

const VARIANTS = {
  default: 'bg-card text-card-foreground border border-border',
  elevated: 'bg-card text-card-foreground shadow-lg',
  outlined: 'bg-transparent text-foreground border-2 border-border',
  glass: 'bg-background/80 backdrop-blur-md border border-border/50',
} as const;

const BASE = 'rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export const Card = forwardRef<HTMLDivElement | HTMLButtonElement, CardProps>(
  ({ variant = 'default', interactive = false, loading = false, className, children, ...props }, ref) => {
    const setRef = (node: HTMLDivElement | HTMLButtonElement | null) => {
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    };
    const shared = {
      ...props,
      'aria-busy': loading,
      'aria-disabled': loading,
      className: cn(

          'relative overflow-hidden',
          BASE,
          VARIANTS[variant ?? 'default'],
          interactive && 'cursor-pointer hover:shadow-lg active:scale-[0.98] transition-all duration-200',
          loading && 'opacity-50 pointer-events-none',
          className
              ),
    };
    const content = (
      <>
        {loading && (
          <span className="absolute inset-0 bg-background/50 flex items-center justify-center z-10" aria-live="polite" aria-label="Loading">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden="true" />
          </span>
        )}
        {children}
      </>
    );
    return interactive
      ? <button type="button" ref={setRef} disabled={loading} {...shared}>{content}</button>
      : <div ref={setRef} {...shared}>{content}</div>;
  }
);
Card.displayName = 'Card';

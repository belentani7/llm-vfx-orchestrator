
'use client';
import { forwardRef, type ButtonHTMLAttributes, Children, type ComponentPropsWithRef, type ReactNode, isValidElement, cloneElement } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  loading?: boolean;
  children?: ReactNode;
}

const VARIANTS = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  ghost: 'hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 focus-visible:ring-offset-background',
} as const;

const SIZES = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 py-2',
  lg: 'h-12 px-8 text-lg',
} as const;

const BASE = 'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-colors disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', asChild = false, loading = false, className, children, disabled, ...props }, ref) => {
    const isDisabled = disabled || loading;
    
    if (asChild) {
      return (
        <slot>
          {Children.map(children, child =>
            isValidElement<ComponentPropsWithRef<'button'>>(child) ? cloneElement(child, {
              ...props,
              ref,
              disabled: isDisabled,
              className: cn(
                BASE,
                VARIANTS[variant ?? 'primary'],
                SIZES[size ?? 'md'],
                className,
                child.props?.className
              ),
              'aria-busy': loading,
              'aria-disabled': isDisabled
            }) : child
          )}
        </slot>
      );
    }

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={cn(BASE, VARIANTS[variant ?? 'primary'], SIZES[size ?? 'md'], className)}
        aria-busy={loading}
        aria-disabled={isDisabled}
        {...props}
      >
        {loading && (
          <svg className="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

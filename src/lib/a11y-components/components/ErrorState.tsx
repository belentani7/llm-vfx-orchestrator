
'use client';
import { cn } from '@/lib/utils';
import { Button } from './Button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorState({ 
  title = 'Something went wrong', 
  message, 
  onRetry, 
  retryLabel = 'Try again',
  className 
}: ErrorStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center py-12 px-4', className)} role="alert">
      <AlertCircle className="mb-4 h-12 w-12 text-destructive" aria-hidden="true" />
      <h3 className="mb-1 text-lg font-medium text-foreground">{title}</h3>
      {message && <p className="mb-4 text-sm text-muted-foreground max-w-sm">{message}</p>}
      {onRetry && (
        <Button variant="primary" onClick={onRetry}>
          <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

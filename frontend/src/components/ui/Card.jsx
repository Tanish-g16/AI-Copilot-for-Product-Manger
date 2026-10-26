import React from 'react';
import { cn } from '../../utils/cn';

export function Card({ className, hoverEffect = false, children, ...props }) {
  return (
    <div
      className={cn(
        'bg-surface border border-border-base rounded-xl transition-all duration-200 shadow-[0_1px_3px_rgba(0,0,0,0.03)]',
        hoverEffect && 'hover:border-brand/40 hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)] cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('px-5 py-4 border-b border-border-base/70 flex items-center justify-between gap-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ className, children, as: Tag = 'h3', ...props }) {
  return (
    <Tag className={cn('text-base font-semibold text-text-main tracking-tight', className)} {...props}>
      {children}
    </Tag>
  );
}

export function CardDescription({ className, children, ...props }) {
  return (
    <p className={cn('text-xs text-text-muted mt-0.5 leading-relaxed', className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('p-5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn('px-5 py-3 bg-surface-elevated/40 border-t border-border-base/70 flex items-center justify-between gap-3 rounded-b-xl', className)} {...props}>
      {children}
    </div>
  );
}

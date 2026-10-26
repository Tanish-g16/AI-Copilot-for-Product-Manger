import React from 'react';
import { cn } from '../../utils/cn';

const variants = {
  default: 'bg-surface-elevated text-text-muted border-border-base',
  primary: 'bg-brand-subtle text-brand border-brand/20',
  success: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50',
  warning: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50',
  error: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50',
  info: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/50',
  outline: 'bg-transparent text-text-main border-border-base',
};

const dotColors = {
  default: 'bg-text-faint',
  primary: 'bg-brand',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-rose-500',
  info: 'bg-blue-500',
  outline: 'bg-text-muted',
};

export function Badge({
  className,
  variant = 'default',
  size = 'sm',
  hasDot = false,
  pulseDot = false,
  children,
  ...props
}) {
  const sizeClasses = {
    xs: 'px-1.5 py-0.5 text-[10px]',
    sm: 'px-2 py-0.5 text-xs font-medium',
    md: 'px-2.5 py-1 text-xs font-medium',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border rounded-full font-medium leading-none whitespace-nowrap select-none transition-colors',
        variants[variant] || variants.default,
        sizeClasses[size] || sizeClasses.sm,
        className
      )}
      {...props}
    >
      {hasDot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulseDot && (
            <span
              className={cn(
                'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
                dotColors[variant] || dotColors.default
              )}
            />
          )}
          <span
            className={cn(
              'relative inline-flex rounded-full h-1.5 w-1.5',
              dotColors[variant] || dotColors.default
            )}
          />
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}

export default Badge;

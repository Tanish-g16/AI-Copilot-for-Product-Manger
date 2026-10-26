import React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-brand hover:bg-brand-hover text-white shadow-xs focus-visible:ring-brand/40',
  secondary: 'bg-surface hover:bg-surface-elevated text-text-main border border-border-base hover:border-border-base/80 focus-visible:ring-brand/30',
  outline: 'bg-transparent hover:bg-brand-subtle text-text-main hover:text-brand border border-border-base focus-visible:ring-brand/30',
  ghost: 'bg-transparent hover:bg-brand-subtle text-text-muted hover:text-brand focus-visible:ring-brand/30',
  subtle: 'bg-brand-subtle hover:bg-brand/20 text-brand font-medium focus-visible:ring-brand/40',
  danger: 'bg-error hover:bg-error/90 text-white shadow-xs focus-visible:ring-error/40',
};

const sizes = {
  xs: 'h-7 px-2.5 text-xs rounded-md gap-1.5',
  sm: 'h-8.5 px-3 text-xs font-medium rounded-lg gap-2',
  md: 'h-10 px-4 text-sm font-medium rounded-lg gap-2',
  lg: 'h-11 px-5 text-base font-medium rounded-lg gap-2.5',
};

export const Button = React.forwardRef(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      type = 'button',
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-150 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 active:scale-[0.98]',
          variants[variant] || variants.primary,
          sizes[size] || sizes.md,
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin shrink-0" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;

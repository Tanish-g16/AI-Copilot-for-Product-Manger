import React from 'react';
import { cn } from '../../utils/cn';
import { Search, X } from 'lucide-react';

export const Input = React.forwardRef(
  (
    {
      className,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      type = 'text',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-medium text-text-main">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && (
            <div className="absolute left-3 flex items-center pointer-events-none text-text-muted">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            type={type}
            className={cn(
              'w-full h-10 px-3.5 bg-surface text-text-main placeholder:text-text-faint text-sm rounded-lg border border-border-base transition-colors duration-150',
              'focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20',
              'disabled:bg-surface-elevated disabled:text-text-muted disabled:cursor-not-allowed',
              leftIcon && 'pl-9.5',
              rightIcon && 'pr-9.5',
              error && 'border-error focus:border-error focus:ring-error/20',
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-3 flex items-center text-text-muted">
              {rightIcon}
            </div>
          )}
        </div>
        {error ? (
          <p className="text-xs text-error font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-text-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = 'Search anything (feedback, features, PRDs)...',
  className,
  showShortcut = false,
  ...props
}) {
  return (
    <div className={cn('relative flex items-center w-full', className)}>
      <Search className="w-4 h-4 text-text-muted absolute left-3 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={cn(
          'w-full h-9.5 pl-9 pr-9 bg-surface-elevated/80 dark:bg-surface hover:bg-surface text-text-main placeholder:text-text-muted text-sm rounded-lg border border-border-base transition-all duration-150',
          'focus:outline-none focus:border-brand focus:bg-surface focus:ring-2 focus:ring-brand/20'
        )}
        {...props}
      />
      {value ? (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3 text-text-muted hover:text-text-main p-0.5 rounded cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      ) : showShortcut ? (
        <div className="absolute right-2.5 hidden sm:flex items-center gap-0.5 pointer-events-none">
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono text-text-muted bg-surface border border-border-base rounded shadow-xs">
            ⌘K
          </kbd>
        </div>
      ) : null}
    </div>
  );
}

export default Input;

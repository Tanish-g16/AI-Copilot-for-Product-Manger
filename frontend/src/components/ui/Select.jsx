import React from 'react';
import { cn } from '../../utils/cn';
import { ChevronDown } from 'lucide-react';

export const Select = React.forwardRef(
  (
    {
      className,
      containerClassName,
      label,
      error,
      options = [],
      value,
      onChange,
      id,
      size = 'default',
      ...props
    },
    ref
  ) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const isSmall = size === 'sm';

    return (
      <div className={cn(label ? 'space-y-1.5' : '', containerClassName || 'w-full')}>
        {label && (
          <label htmlFor={selectId} className="block text-xs font-medium text-text-main">
            {label}
          </label>
        )}
        <div className="relative w-full">
          <select
            ref={ref}
            id={selectId}
            value={value}
            onChange={onChange}
            className={cn(
              'w-full bg-surface text-text-main rounded-lg border border-border-base transition-colors duration-150 appearance-none cursor-pointer',
              isSmall ? 'h-9 pl-3 pr-8 text-xs' : 'h-10 pl-3.5 pr-9 text-sm',
              'focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20',
              error && 'border-error focus:border-error focus:ring-error/20',
              className
            )}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-surface text-text-main py-1">
                {opt.label}
              </option>
            ))}
          </select>
          <div
            className={cn(
              'absolute top-1/2 -translate-y-1/2 pointer-events-none text-text-muted',
              isSmall ? 'right-2.5' : 'right-3'
            )}
          >
            <ChevronDown className={isSmall ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          </div>
        </div>
        {error && <p className="text-xs text-error font-medium">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;

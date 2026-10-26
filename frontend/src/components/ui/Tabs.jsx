import React from 'react';
import { cn } from '../../utils/cn';

export function Tabs({ tabs, activeTab, onChange, className }) {
  return (
    <div className={cn('flex items-center gap-1 p-1 bg-surface-elevated rounded-lg border border-border-base/70', className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              'px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 cursor-pointer flex items-center gap-1.5',
              isActive
                ? 'bg-surface text-text-main shadow-xs font-semibold'
                : 'text-text-muted hover:text-text-main hover:bg-surface/50'
            )}
          >
            {tab.icon && <span className="w-3.5 h-3.5">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  'px-1.5 py-0.2 text-[10px] rounded-full',
                  isActive ? 'bg-brand-subtle text-brand' : 'bg-surface border border-border-base text-text-muted'
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;

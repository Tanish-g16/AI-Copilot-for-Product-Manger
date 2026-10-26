import React, { useState } from 'react';
import { Badge } from '../../../components/ui/Badge';

export function FeatureAdoptionChart({ features = [] }) {
  const [filterCategory, setFilterCategory] = useState('all');

  const filtered = filterCategory === 'all'
    ? features
    : features.filter((f) => f.category === filterCategory);

  const getBarColor = (rate) => {
    if (rate >= 80) return 'bg-brand';
    if (rate >= 65) return 'bg-indigo-500';
    if (rate >= 50) return 'bg-sky-500';
    return 'bg-slate-400 dark:bg-slate-500';
  };

  const categories = ['all', ...new Set(features.map((f) => f.category))];

  return (
    <div className="p-5 rounded-xl bg-surface border border-border-base shadow-xs space-y-4 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-text-main">
              Feature Adoption & Engagement Rank
            </h3>
            <Badge variant="primary" size="xs">
              6 Modules
            </Badge>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Active monthly user penetration per core product capability.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                filterCategory === cat
                  ? 'bg-brand text-white'
                  : 'bg-surface-elevated text-text-muted hover:text-text-main border border-border-base/60'
              }`}
            >
              {cat === 'all' ? 'All Modules' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Feature Progress List */}
      <div className="space-y-3.5">
        {filtered.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-semibold text-text-main truncate">{item.name}</span>
                <span className="text-[10px] text-text-muted px-1.5 py-0.5 rounded bg-surface-elevated border border-border-base/50">
                  {item.category}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-text-muted text-[11px]">
                  {item.activeUsers.toLocaleString()} active PMs
                </span>
                <span className="font-bold text-text-main w-9 text-right text-xs">
                  {item.adoptionRate}%
                </span>
              </div>
            </div>

            {/* Bar meter */}
            <div className="h-2 w-full rounded-full bg-surface-elevated overflow-hidden border border-border-base/50">
              <div
                className={`h-full rounded-full ${getBarColor(item.adoptionRate)} transition-all duration-500`}
                style={{ width: `${item.adoptionRate}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-border-base/60 flex items-center justify-between text-xs text-text-muted">
        <span>Average Feature Adoption: <strong className="text-text-main">62.7%</strong></span>
        <span className="text-emerald-600 dark:text-emerald-400 font-medium">Top Tier: AI PRD Studio</span>
      </div>
    </div>
  );
}

export default FeatureAdoptionChart;

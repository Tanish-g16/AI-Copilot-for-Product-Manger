import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import { UserCheck, Sparkles } from 'lucide-react';

export function RetentionCohortChart({ cohorts = [] }) {
  const getCellBg = (val) => {
    if (val === null || val === undefined) return 'bg-transparent text-text-faint';
    if (val === 100) return 'bg-brand/15 text-brand font-bold';
    if (val >= 75) return 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-semibold';
    if (val >= 60) return 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-medium';
    if (val >= 48) return 'bg-amber-500/15 text-amber-600 dark:text-amber-400 font-medium';
    return 'bg-rose-500/15 text-rose-600 dark:text-rose-400 font-medium';
  };

  const columns = [
    { key: 'day1', label: 'Day 1' },
    { key: 'day7', label: 'Day 7' },
    { key: 'day14', label: 'Day 14' },
    { key: 'day30', label: 'Day 30' },
    { key: 'day60', label: 'Day 60' },
    { key: 'day90', label: 'Day 90' },
  ];

  return (
    <div className="p-5 rounded-xl bg-surface border border-border-base shadow-xs space-y-4 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-text-main">
              User Retention Cohort Heatmap
            </h3>
            <Badge variant="success" size="xs">
              +16% 30d Lift
            </Badge>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Percentage of signups returning over 90-day retention intervals.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-text-muted">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-emerald-500/40 inline-block"></span>
            <span className="text-[11px]">&gt;75%</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-indigo-500/30 inline-block"></span>
            <span className="text-[11px]">60-75%</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded bg-amber-500/30 inline-block"></span>
            <span className="text-[11px]">&lt;60%</span>
          </div>
        </div>
      </div>

      {/* Cohort Matrix Table */}
      <div className="overflow-x-auto min-w-0">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="border-b border-border-base text-text-muted font-medium">
              <th className="py-2.5 px-3 text-left font-medium">Cohort</th>
              {columns.map((c) => (
                <th key={c.key} className="py-2.5 px-3 font-medium">
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base/40">
            {cohorts.map((row, i) => (
              <tr key={i} className="hover:bg-surface-elevated/40 transition-colors">
                <td className="py-2.5 px-3 text-left font-semibold text-text-main whitespace-nowrap">
                  {row.cohort}
                </td>
                {columns.map((col) => {
                  const val = row[col.key];
                  return (
                    <td key={col.key} className="py-2 px-2.5">
                      <div
                        className={`py-1 px-2 rounded-md transition-all text-xs ${getCellBg(
                          val
                        )}`}
                      >
                        {val !== null && val !== undefined ? `${val}%` : '—'}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Simulated AI Cohort Retention Takeaway */}
      <div className="p-3 rounded-xl bg-surface-elevated/60 border border-border-base flex items-start gap-2.5 text-xs text-text-muted">
        <Sparkles className="w-4 h-4 text-brand shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-text-main font-semibold">Simulated AI Insight:</strong> Day-30 retention shows a gradual upward trend from <span className="font-semibold text-text-main">55%</span> (May cohort) to <span className="font-semibold text-emerald-600 dark:text-emerald-400">71%</span> (September cohort). Correlation with product workflow adoption is a simulated hypothesis based on modeled telemetry.
        </p>
      </div>
    </div>
  );
}

export default RetentionCohortChart;

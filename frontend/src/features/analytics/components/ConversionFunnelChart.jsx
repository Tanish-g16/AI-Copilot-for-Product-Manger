import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import { ArrowDown, CheckCircle2, TrendingDown } from 'lucide-react';

export function ConversionFunnelChart({ funnel = [] }) {
  return (
    <div className="p-5 rounded-xl bg-surface border border-border-base shadow-xs space-y-4 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-text-main">
              Customer Onboarding & Conversion Funnel
            </h3>
            <Badge variant="warning" size="xs">
              6.4% End-to-End
            </Badge>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Stage-by-stage dropoff from initial signup to paid enterprise contract.
          </p>
        </div>
        <div className="text-xs text-text-muted">
          Sample: <span className="font-semibold text-text-main">18,500 trials</span>
        </div>
      </div>

      {/* Funnel Stages List */}
      <div className="space-y-3">
        {funnel.map((stage, idx) => {
          // Dynamic width calculation for visual tapering
          const widthPct = Math.max(stage.percentage, 18);

          return (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-text-main text-[11px] sm:text-xs">
                  {stage.stage}
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-text-main">
                    {stage.count.toLocaleString()}
                  </span>
                  <span className="text-text-muted text-[11px]">
                    ({stage.percentage}%)
                  </span>
                  {idx > 0 && (
                    <span className="text-[10px] text-rose-500 font-medium bg-rose-500/10 px-1 rounded">
                      {stage.dropoff}
                    </span>
                  )}
                </div>
              </div>

              {/* Progress visual bar with tapering */}
              <div className="h-3 w-full rounded-md bg-surface-elevated overflow-hidden border border-border-base/40">
                <div
                  className="h-full rounded-md bg-gradient-to-r from-brand to-indigo-500 transition-all duration-500"
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 rounded-lg bg-surface-elevated/60 border border-border-base text-xs text-text-muted flex items-center justify-between flex-wrap gap-2">
        <span className="text-[11px]">
          Highest Drop-off Point: <strong className="text-text-main">Stage 5 (Paid Activation)</strong>
        </span>
        <span className="text-brand font-semibold text-[11px]">
          Target: Elevate Ingestion to PRD Activation +15%
        </span>
      </div>
    </div>
  );
}

export default ConversionFunnelChart;

import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import { TrendingDown, ShieldAlert, DollarSign } from 'lucide-react';

export function ChurnAnalyticsCard({ churnData = [] }) {
  return (
    <div className="p-5 rounded-xl bg-surface border border-border-base shadow-xs space-y-4 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-text-main">
              Subscription Churn & Revenue Retention
            </h3>
            <Badge variant="success" size="xs">
              1.8% Gross Churn
            </Badge>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            SaaS churn segmentation by pricing tier and lost MRR.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-text-muted">Net Revenue Retention:</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">118.2%</span>
        </div>
      </div>

      {/* Tier breakdown cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {churnData.map((tier, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-surface-elevated/70 border border-border-base/80 space-y-2 min-w-0"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-text-main text-xs">{tier.plan} Tier</span>
              <span
                className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                  tier.churnRate <= 1.0
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                    : tier.churnRate <= 2.0
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10'
                    : 'text-amber-600 dark:text-amber-400 bg-amber-500/10'
                }`}
              >
                {tier.churnRate}% churn
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-text-muted text-[11px]">
                <span>Cancelled Accounts:</span>
                <span className="font-medium text-text-main">{tier.count}</span>
              </div>
              <div className="flex items-center justify-between text-text-muted text-[11px]">
                <span>MRR Impact:</span>
                <span className="font-semibold text-rose-500">{tier.revenueLost}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Health metrics bar */}
      <div className="pt-2 border-t border-border-base/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div>
          <span className="text-text-muted text-[10px] block">LTV / CAC</span>
          <span className="font-bold text-text-main text-xs">4.2x (Elite)</span>
        </div>
        <div>
          <span className="text-text-muted text-[10px] block">Payback Period</span>
          <span className="font-bold text-text-main text-xs">7.8 months</span>
        </div>
        <div>
          <span className="text-text-muted text-[10px] block">Gross MRR Churn</span>
          <span className="font-bold text-text-main text-xs">$7,958 / mo</span>
        </div>
        <div>
          <span className="text-text-muted text-[10px] block">Expansion MRR</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">+$24,190 / mo</span>
        </div>
      </div>
    </div>
  );
}

export default ChurnAnalyticsCard;

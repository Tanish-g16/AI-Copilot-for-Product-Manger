import React from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import {
  MessageSquareQuote,
  AlertTriangle,
  Lightbulb,
  Milestone,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

export function KpiMetricsGrid({ kpis }) {
  if (!kpis) return null;

  const items = [
    {
      title: 'Total Customer Feedback',
      value: kpis.totalFeedback.value,
      change: kpis.totalFeedback.change,
      isPositiveTrend: kpis.totalFeedback.isPositiveTrend,
      comparison: kpis.totalFeedback.comparison,
      breakdown: kpis.totalFeedback.breakdown,
      icon: MessageSquareQuote,
      iconBg: 'bg-brand-subtle text-brand',
    },
    {
      title: 'Critical Pain Points',
      value: kpis.criticalPainPoints.value,
      change: kpis.criticalPainPoints.change,
      isPositiveTrend: kpis.criticalPainPoints.isPositiveTrend,
      comparison: kpis.criticalPainPoints.comparison,
      breakdown: kpis.criticalPainPoints.breakdown,
      icon: AlertTriangle,
      iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400',
      isAlert: true,
    },
    {
      title: 'Feature Opportunities',
      value: kpis.featureOpportunities.value,
      change: kpis.featureOpportunities.change,
      isPositiveTrend: kpis.featureOpportunities.isPositiveTrend,
      comparison: kpis.featureOpportunities.comparison,
      breakdown: kpis.featureOpportunities.breakdown,
      icon: Lightbulb,
      iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
    },
    {
      title: 'Active Roadmap Items',
      value: kpis.activeRoadmapItems.value,
      change: kpis.activeRoadmapItems.change,
      isPositiveTrend: kpis.activeRoadmapItems.isPositiveTrend,
      comparison: kpis.activeRoadmapItems.comparison,
      breakdown: kpis.activeRoadmapItems.breakdown,
      icon: Milestone,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 min-w-0">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <Card key={idx} hoverEffect className="group min-w-0">
            <CardContent className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-text-muted">{item.title}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${item.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-2xl sm:text-3xl font-bold text-text-main tracking-tight">
                  {item.value}
                </span>

                <div
                  className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded ${
                    item.isPositiveTrend
                      ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400'
                      : 'text-rose-700 bg-rose-50 dark:bg-rose-950/30 dark:text-rose-400'
                  }`}
                >
                  {item.isPositiveTrend ? (
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" />
                  )}
                  <span>{item.change}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-border-base/60 flex items-center justify-between gap-2 text-[11px] text-text-muted">
                <span className="truncate">{item.breakdown}</span>
                <span className="text-text-faint shrink-0">{item.comparison}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default KpiMetricsGrid;

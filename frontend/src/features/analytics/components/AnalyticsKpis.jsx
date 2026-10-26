import React from 'react';
import { Card } from '../../../components/ui/Card';
import { Skeleton } from '../../../components/ui/Skeleton';
import {
  Users,
  UserCheck,
  TrendingUp,
  TrendingDown,
  Layers,
  ArrowUpRight,
  Clock,
  Sparkles,
} from 'lucide-react';

export function AnalyticsKpis({ kpis, loading }) {
  if (loading || !kpis) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 min-w-0">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="p-4 rounded-xl bg-surface border border-border-base min-w-0">
            <Skeleton className="w-16 h-4 mb-2" />
            <Skeleton className="w-24 h-7 mb-2" />
            <Skeleton className="w-20 h-3" />
          </div>
        ))}
      </div>
    );
  }

  const items = [
    {
      title: 'Active Users (DAU)',
      value: kpis.activeUsers?.value || '14,820',
      change: kpis.activeUsers?.change || '+12.4%',
      period: kpis.activeUsers?.period || 'vs last 30d',
      icon: Users,
      color: 'text-brand',
      bgColor: 'bg-brand/10',
      isPositive: true,
    },
    {
      title: '30-Day Retention',
      value: kpis.retentionRate?.value || '78.4%',
      change: kpis.retentionRate?.change || '+3.1%',
      period: kpis.retentionRate?.period || 'cohort benchmark',
      icon: UserCheck,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-500/10',
      isPositive: true,
    },
    {
      title: 'Revenue Churn',
      value: kpis.churnRate?.value || '1.8%',
      change: kpis.churnRate?.change || '-0.4%',
      period: kpis.churnRate?.period || 'monthly gross',
      icon: TrendingDown,
      color: 'text-teal-500',
      bgColor: 'bg-teal-500/10',
      isPositive: true, // Lower churn is positive
    },
    {
      title: 'Feature Adoption',
      value: kpis.featureAdoption?.value || '62.7%',
      change: kpis.featureAdoption?.change || '+8.5%',
      period: kpis.featureAdoption?.period || 'core AI features',
      icon: Sparkles,
      color: 'text-indigo-500',
      bgColor: 'bg-indigo-500/10',
      isPositive: true,
    },
    {
      title: 'Paid Conversion',
      value: kpis.conversionRate?.value || '6.4%',
      change: kpis.conversionRate?.change || '+1.2%',
      period: kpis.conversionRate?.period || 'trial to enterprise',
      icon: ArrowUpRight,
      color: 'text-amber-500',
      bgColor: 'bg-amber-500/10',
      isPositive: true,
    },
    {
      title: 'Avg Session Time',
      value: kpis.avgSessionDuration?.value || '18m 42s',
      change: kpis.avgSessionDuration?.change || '+2m 10s',
      period: kpis.avgSessionDuration?.period || 'per active PM',
      icon: Clock,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      isPositive: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 min-w-0">
      {items.map((item, idx) => {
        const Icon = item.icon;
        return (
          <div
            key={idx}
            className="p-4 rounded-xl bg-surface border border-border-base shadow-xs hover:border-brand/40 transition-colors flex flex-col justify-between min-w-0"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-text-muted truncate">
                {item.title}
              </span>
              <div className={`p-1.5 rounded-lg ${item.bgColor} shrink-0`}>
                <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xl font-bold tracking-tight text-text-main truncate">
                {item.value}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] flex-wrap">
                <span
                  className={`font-semibold inline-flex items-center ${
                    item.isPositive
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {item.change}
                </span>
                <span className="text-text-faint truncate">{item.period}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default AnalyticsKpis;

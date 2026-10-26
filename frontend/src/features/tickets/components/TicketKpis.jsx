import React from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import {
  LifeBuoy,
  AlertCircle,
  Clock,
  CheckCircle2,
  Users,
} from 'lucide-react';

export function TicketKpis({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      title: 'Active Tickets',
      value: stats.total,
      sublabel: `${stats.open} open · ${stats.inProgress} in progress`,
      badge: 'Support Queue',
      badgePositive: true,
      icon: LifeBuoy,
      iconBg: 'bg-brand-subtle text-brand',
    },
    {
      title: 'Critical & High Severity',
      value: stats.urgentCount,
      sublabel: `${stats.critical} critical · ${stats.high} high`,
      badge: 'SLA At Risk',
      badgePositive: false,
      icon: AlertCircle,
      iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400',
    },
    {
      title: 'Avg Response Time',
      value: stats.avgResponseTime,
      sublabel: 'Target: < 4.0 hrs',
      badge: 'Well within SLA',
      badgePositive: true,
      icon: Clock,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400',
    },
    {
      title: 'Resolved This Week',
      value: stats.resolvedThisWeek,
      sublabel: 'Customer issues closed',
      badge: '+6 vs last week',
      badgePositive: true,
      icon: CheckCircle2,
      iconBg: 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 min-w-0">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card key={idx} hoverEffect className="min-w-0">
            <CardContent className="p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-text-muted">{card.title}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${card.iconBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="text-2xl font-bold text-text-main tracking-tight font-mono">
                  {card.value}
                </span>
                <span
                  className={`text-[11px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                    card.badgePositive
                      ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400'
                      : 'text-rose-700 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400'
                  }`}
                >
                  {card.badge}
                </span>
              </div>

              <div className="pt-2 border-t border-border-base/60 text-[11px] text-text-muted truncate">
                {card.sublabel}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default TicketKpis;

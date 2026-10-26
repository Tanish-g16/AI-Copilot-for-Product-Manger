import React from 'react';
import { Card, CardContent } from '../../../components/ui/Card';
import {
  MessageSquareQuote,
  ThumbsUp,
  ThumbsDown,
  AlertTriangle,
  Clock,
  ArrowUpRight,
} from 'lucide-react';

export function FeedbackKpis({ stats }) {
  if (!stats) return null;

  const cards = [
    {
      title: 'Total Feedback',
      value: stats.total,
      sublabel: 'Ingested across channels',
      badge: '+14% this month',
      badgePositive: true,
      icon: MessageSquareQuote,
      iconBg: 'bg-brand-subtle text-brand',
    },
    {
      title: 'Positive Sentiment',
      value: `${stats.positive} (${stats.positiveRate}%)`,
      sublabel: 'Delighted user reviews',
      badge: 'High customer CSAT',
      badgePositive: true,
      icon: ThumbsUp,
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400',
    },
    {
      title: 'Negative Friction',
      value: `${stats.negative} (${stats.negativeRate}%)`,
      sublabel: 'Reported bugs & blockers',
      badge: 'Requires PM review',
      badgePositive: false,
      icon: ThumbsDown,
      iconBg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400',
    },
    {
      title: 'Unresolved Issues',
      value: stats.unresolved,
      sublabel: 'Open & in-review items',
      badge: `${stats.highPriority} High Priority`,
      badgePositive: false,
      icon: AlertTriangle,
      iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400',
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

export default FeedbackKpis;

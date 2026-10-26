import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useTheme } from '../../hooks/useTheme';

export function FeedbackTrendChart({ data = [] }) {
  const { isDark } = useTheme();

  const strokeColor = '#4254D8';
  const gridColor = isDark ? '#1E293B' : '#E7ECF2';
  const textColor = isDark ? '#94A3B8' : '#64748B';

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-surface border border-border-base rounded-xl p-3 shadow-lg text-xs space-y-1.5">
          <p className="font-semibold text-text-main">{label}</p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-text-muted">Total Volume:</span>
            <span className="font-bold text-brand">{item.total}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-emerald-600 dark:text-emerald-400">Positive:</span>
            <span>{item.positive}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-slate-500">Neutral:</span>
            <span>{item.neutral}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-[11px]">
            <span className="text-rose-600 dark:text-rose-400">Negative:</span>
            <span>{item.negative}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-64 sm:h-72 min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
          <defs>
            <linearGradient id="feedbackTrendGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={strokeColor} stopOpacity={0.25} />
              <stop offset="95%" stopColor={strokeColor} stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
          <XAxis
            dataKey="week"
            stroke={textColor}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: gridColor }}
          />
          <YAxis
            stroke={textColor}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: gridColor }}
            domain={['auto', 'auto']}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="total"
            stroke={strokeColor}
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#feedbackTrendGradient)"
            activeDot={{ r: 5, fill: strokeColor, stroke: '#FFFFFF', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default FeedbackTrendChart;

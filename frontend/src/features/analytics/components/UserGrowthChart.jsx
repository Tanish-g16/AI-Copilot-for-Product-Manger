import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useTheme } from '../../../hooks/useTheme';
import { Badge } from '../../../components/ui/Badge';
import { TrendingUp, Users } from 'lucide-react';

export function UserGrowthChart({ data = [] }) {
  const { isDark } = useTheme();
  const [metric, setMetric] = useState('dau'); // 'dau' | 'mau' | 'newUsers'

  const strokeColor = '#4254D8';
  const secondaryColor = '#10B981';
  const gridColor = isDark ? '#1E293B' : '#E7ECF2';
  const textColor = isDark ? '#94A3B8' : '#64748B';

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-surface border border-border-base rounded-xl p-3 shadow-lg text-xs space-y-1.5 min-w-[160px]">
          <p className="font-semibold text-text-main border-b border-border-base/60 pb-1">
            {label} 2026
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-text-muted">Daily Active (DAU):</span>
            <span className="font-bold text-brand">{item.dau?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-text-muted">Monthly Active (MAU):</span>
            <span className="font-bold text-indigo-500">{item.mau?.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-emerald-600 dark:text-emerald-400">New Signups:</span>
            <span className="font-bold text-emerald-500">+{item.newUsers?.toLocaleString()}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const getMetricConfig = () => {
    switch (metric) {
      case 'mau':
        return {
          key: 'mau',
          name: 'Monthly Active Users',
          stroke: '#6366F1',
          fillId: 'mauGrowthGradient',
          formatY: (val) => `${(val / 1000).toFixed(0)}k`,
        };
      case 'newUsers':
        return {
          key: 'newUsers',
          name: 'Daily New Signups',
          stroke: '#10B981',
          fillId: 'newUsersGradient',
          formatY: (val) => `${val}`,
        };
      default:
        return {
          key: 'dau',
          name: 'Daily Active Users',
          stroke: '#4254D8',
          fillId: 'dauGrowthGradient',
          formatY: (val) => `${(val / 1000).toFixed(1)}k`,
        };
    }
  };

  const activeConfig = getMetricConfig();

  const latest = data.length > 0 ? data[data.length - 1] : { dau: 14820, mau: 124300 };
  const currentDau = latest.dau ? latest.dau.toLocaleString() : '14,820';
  const dauMauRatio = latest.mau ? `${((latest.dau / latest.mau) * 100).toFixed(1)}% (Healthy)` : '11.9% (Healthy)';
  const totalNewUsers = data.reduce((sum, item) => sum + (item.newUsers || 0), 0);
  const netNewText = `+${totalNewUsers.toLocaleString()} users`;

  return (
    <div className="p-5 rounded-xl bg-surface border border-border-base shadow-xs space-y-4 min-w-0">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-text-main">
              User Growth & Activity Trajectory
            </h3>
            <Badge variant="outline" size="xs">
              Demo Analytics
            </Badge>
          </div>
          <p className="text-xs text-text-muted mt-0.5">
            Active user velocity over the selected reporting window.
          </p>
        </div>

        {/* Metric Selector Pills */}
        <div className="flex items-center p-1 rounded-lg bg-surface-elevated border border-border-base text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMetric('dau')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              metric === 'dau'
                ? 'bg-brand text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            DAU
          </button>
          <button
            type="button"
            onClick={() => setMetric('mau')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              metric === 'mau'
                ? 'bg-brand text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            MAU
          </button>
          <button
            type="button"
            onClick={() => setMetric('newUsers')}
            className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              metric === 'newUsers'
                ? 'bg-brand text-white shadow-xs'
                : 'text-text-muted hover:text-text-main'
            }`}
          >
            New Users
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-72 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="dauGrowthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4254D8" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4254D8" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="mauGrowthGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="newUsersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis
              dataKey="date"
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
              tickFormatter={activeConfig.formatY}
              domain={['auto', 'auto']}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={activeConfig.key}
              stroke={activeConfig.stroke}
              strokeWidth={2.5}
              fillOpacity={1}
              fill={`url(#${activeConfig.fillId})`}
              activeDot={{ r: 5, fill: activeConfig.stroke, stroke: '#FFFFFF', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer stats summary */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border-base/70 text-center text-xs">
        <div>
          <span className="text-text-muted text-[10px] block">Current DAU</span>
          <span className="font-bold text-text-main text-xs">{currentDau}</span>
        </div>
        <div>
          <span className="text-text-muted text-[10px] block">DAU / MAU Ratio</span>
          <span className="font-bold text-brand text-xs">{dauMauRatio}</span>
        </div>
        <div>
          <span className="text-text-muted text-[10px] block">Period Net New</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400 text-xs">{netNewText}</span>
        </div>
      </div>
    </div>
  );
}

export default UserGrowthChart;

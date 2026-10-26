import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

export function SentimentDonutChart({ data = [] }) {
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-surface border border-border-base rounded-xl p-2.5 shadow-lg text-xs space-y-1">
          <p className="font-semibold text-text-main flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full inline-block"
              style={{ backgroundColor: item.color }}
            />
            {item.name} Sentiment
          </p>
          <div className="flex justify-between gap-3 text-text-muted">
            <span>Feedback items:</span>
            <span className="font-bold text-text-main font-mono">{item.value}</span>
          </div>
          <div className="flex justify-between gap-3 text-text-muted">
            <span>Share:</span>
            <span className="font-bold text-text-main font-mono">{item.percentage}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const positivePercent = data.find((d) => d.name === 'Positive')?.percentage || 64;

  return (
    <div className="flex flex-col items-center justify-center space-y-4 w-full">
      {/* Centered Donut Graphic with inner callout */}
      <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              innerRadius={46}
              outerRadius={64}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
          <span className="text-xl sm:text-2xl font-bold text-text-main tracking-tight font-mono">
            {positivePercent}%
          </span>
          <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">
            Positive
          </span>
        </div>
      </div>

      {/* Segmented visual distribution bar */}
      <div className="w-full flex h-2 rounded-full overflow-hidden bg-surface-elevated gap-0.5">
        {data.map((item) => (
          <div
            key={item.name}
            style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
            title={`${item.name}: ${item.percentage}%`}
            className="h-full transition-all duration-300"
          />
        ))}
      </div>

      {/* Aligned Legend List with no text clipping */}
      <div className="w-full space-y-2">
        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between p-2 rounded-lg bg-surface-elevated/40 border border-border-base/50 text-xs hover:bg-surface-elevated/70 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium text-text-main truncate">{item.name}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="text-text-muted text-[11px] font-mono">{item.value}</span>
              <span
                className="px-1.5 py-0.5 rounded text-[11px] font-bold font-mono"
                style={{
                  backgroundColor: `${item.color}15`,
                  color: item.color,
                }}
              >
                {item.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SentimentDonutChart;

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, TrendingUp, ArrowRight, Sparkles, MessageSquareQuote } from 'lucide-react';

export function TopPainPointsList({ painPoints = [], workspaceId }) {
  const navigate = useNavigate();

  const getSeverityBadge = (severity) => {
    switch (severity.toLowerCase()) {
      case 'critical':
        return <Badge variant="error" size="xs" hasDot pulseDot>Critical</Badge>;
      case 'high':
        return <Badge variant="warning" size="xs" hasDot>High</Badge>;
      case 'medium':
        return <Badge variant="info" size="xs">Medium</Badge>;
      default:
        return <Badge variant="default" size="xs">{severity}</Badge>;
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <AlertCircle className="w-4 h-4" />
          </div>
          <div>
            <CardTitle>Top Customer Pain Points</CardTitle>
            <p className="text-xs text-text-muted">Ranked by frequency and impact from feedback</p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="xs"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          onClick={() => navigate(`/app/${workspaceId}/insights`)}
        >
          View All Insights
        </Button>
      </CardHeader>

      <CardContent className="p-0 divide-y divide-border-base/70 flex-1">
        {painPoints.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:p-5 hover:bg-surface-elevated/40 transition-colors space-y-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-5 h-5 rounded-full bg-surface-elevated border border-border-base text-text-muted text-[11px] font-bold flex items-center justify-center shrink-0">
                  {item.rank}
                </span>
                <h4 className="text-sm font-semibold text-text-main truncate">
                  {item.title}
                </h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {getSeverityBadge(item.severity)}
                <span className="text-xs font-medium text-text-muted">
                  {item.mentions} mentions
                </span>
              </div>
            </div>

            {/* Evidence quote */}
            <div className="flex items-start gap-2 p-2.5 rounded-lg bg-surface-elevated/60 border border-border-base/60 text-xs text-text-main">
              <MessageSquareQuote className="w-3.5 h-3.5 text-text-muted shrink-0 mt-0.5" />
              <p className="italic text-[11px] text-text-muted leading-relaxed">
                "{item.evidence}"
              </p>
            </div>

            {/* Bottom metadata & actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
              <div className="flex items-center gap-3 text-text-muted">
                <span className="flex items-center gap-1 font-medium">
                  <TrendingUp className="w-3 h-3 text-rose-500" />
                  {item.trend}
                </span>
                <span>·</span>
                <span>Affected: <strong className="text-text-main">{item.affectedFeature}</strong></span>
              </div>

              <button
                type="button"
                onClick={() => navigate(`/app/${workspaceId}/prds`)}
                className="text-brand hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Draft PRD Solution</span>
                <Sparkles className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default TopPainPointsList;

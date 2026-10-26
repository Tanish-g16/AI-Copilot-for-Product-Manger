import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { Sliders, ArrowRight, FileText, CheckCircle2 } from 'lucide-react';

export function TopFeaturePriorities({ features = [], workspaceId }) {
  const navigate = useNavigate();

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PRD Ready':
        return <Badge variant="success" size="xs">PRD Ready</Badge>;
      case 'Prioritized':
        return <Badge variant="primary" size="xs">Prioritized</Badge>;
      case 'Discovery':
        return <Badge variant="warning" size="xs">Discovery</Badge>;
      case 'In Review':
        return <Badge variant="info" size="xs">In Review</Badge>;
      default:
        return <Badge variant="default" size="xs">{status}</Badge>;
    }
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-subtle text-brand flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <CardTitle>Top Feature Priorities (RICE)</CardTitle>
            <p className="text-xs text-text-muted">Ranked opportunities calculated via Reach × Impact × Conf / Effort</p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="xs"
          rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          onClick={() => navigate(`/app/${workspaceId}/prioritization`)}
        >
          Open Matrix
        </Button>
      </CardHeader>

      <CardContent className="p-0 divide-y divide-border-base/70 flex-1">
        {features.map((feat) => (
          <div
            key={feat.id}
            className="p-4 sm:p-5 hover:bg-surface-elevated/40 transition-colors space-y-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-surface-elevated text-text-muted border border-border-base shrink-0">
                    {feat.priority}
                  </span>
                  <h4 className="text-sm font-semibold text-text-main truncate">
                    {feat.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2 mt-1 text-[11px] text-text-muted">
                  <span className="font-medium text-brand">{feat.category}</span>
                  <span>·</span>
                  <span>{feat.demandCount} customer requests</span>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <div className="flex items-baseline gap-1">
                  <span className="text-xs text-text-muted font-medium">RICE:</span>
                  <span className="text-base font-bold text-brand">
                    {feat.riceScore.toLocaleString()}
                  </span>
                </div>
                <div className="mt-1">{getStatusBadge(feat.status)}</div>
              </div>
            </div>

            {/* RICE parameters breakdown bar */}
            <div className="grid grid-cols-4 gap-1 p-2 bg-surface-elevated/50 rounded-lg text-center text-[11px] border border-border-base/50">
              <div>
                <span className="text-text-muted block text-[10px]">Reach</span>
                <span className="font-semibold text-text-main">{feat.reach.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-text-muted block text-[10px]">Impact</span>
                <span className="font-semibold text-text-main">{feat.impact}x</span>
              </div>
              <div>
                <span className="text-text-muted block text-[10px]">Confidence</span>
                <span className="font-semibold text-text-main">{Math.round(feat.confidence * 100)}%</span>
              </div>
              <div>
                <span className="text-text-muted block text-[10px]">Effort</span>
                <span className="font-semibold text-text-main">{feat.effort} mo</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5 text-[11px]">
              <span className="text-text-muted">
                {feat.linkedPainPointId ? (
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Linked to verified customer pain point
                  </span>
                ) : (
                  'Discovered via feature requests'
                )}
              </span>

              <button
                type="button"
                onClick={() => navigate(`/app/${workspaceId}/prds?feature=${feat.id}`)}
                className="text-brand hover:underline font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <span>View PRD</span>
                <FileText className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default TopFeaturePriorities;

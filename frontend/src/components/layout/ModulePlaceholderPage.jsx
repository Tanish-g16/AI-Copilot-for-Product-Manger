import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ArrowLeft, Sparkles, Layers, Terminal } from 'lucide-react';

export function ModulePlaceholderPage({
  title,
  subtitle,
  phase = 'Phase 2',
  endpoint = '/api/v1/workspaces/{workspaceId}/...',
  features = [],
}) {
  const navigate = useNavigate();
  const { workspaceId = 'ws_001' } = useParams();

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-6 animate-in fade-in duration-150">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
          onClick={() => navigate(`/app/${workspaceId}/overview`)}
        >
          Back to Overview
        </Button>
        <Badge variant="primary" size="sm">{phase} Target</Badge>
      </div>

      <Card>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-text-main tracking-tight">{title}</h1>
              <Badge variant="outline" size="xs" className="bg-surface-elevated/50 text-text-muted">
                Contract Specified · Backend Offline
              </Badge>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">{subtitle}</p>
          </div>

          <div className="p-4 rounded-xl bg-surface-elevated border border-border-base space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-text-main">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-brand" />
                <span>Proposed FastAPI Contract Endpoint</span>
              </div>
              <Badge variant="warning" size="xs">Mock Simulated</Badge>
            </div>
            <code className="block p-2.5 rounded-lg bg-surface border border-border-base text-xs font-mono text-brand overflow-x-auto">
              GET {endpoint}
            </code>
            <p className="text-[11px] text-text-muted">
              Documented in <span className="font-semibold text-text-main">docs/API_CONTRACT.md</span> for the Python FastAPI development team.
            </p>
          </div>

          {features.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Planned Module Capabilities
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-surface-elevated/50 border border-border-base/60 text-xs flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-brand shrink-0" />
                    <span className="text-text-main font-medium">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-2 flex items-center justify-between border-t border-border-base/70">
            <span className="text-xs text-text-muted">
              Current focus: <strong>Phase 1 SaaS Foundation & Overview Dashboard</strong>
            </span>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate(`/app/${workspaceId}/overview`)}
            >
              Return to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ModulePlaceholderPage;

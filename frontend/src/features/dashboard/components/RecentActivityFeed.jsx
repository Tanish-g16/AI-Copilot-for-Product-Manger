import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Activity, Clock, Sparkles, FileText, Sliders, Calendar, Upload } from 'lucide-react';

export function RecentActivityFeed({ activities = [] }) {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'ai_analysis':
        return <Sparkles className="w-3.5 h-3.5 text-brand" />;
      case 'prd_created':
        return <FileText className="w-3.5 h-3.5 text-blue-500" />;
      case 'prioritization':
        return <Sliders className="w-3.5 h-3.5 text-amber-500" />;
      case 'roadmap':
        return <Calendar className="w-3.5 h-3.5 text-emerald-500" />;
      case 'feedback_imported':
        return <Upload className="w-3.5 h-3.5 text-purple-500" />;
      default:
        return <Activity className="w-3.5 h-3.5 text-text-muted" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-surface-elevated text-text-main flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <CardTitle>Recent Workspace Activity</CardTitle>
            <p className="text-xs text-text-muted">Live audit stream across AI processing, PRDs, and roadmaps</p>
          </div>
        </div>
        <Badge variant="outline" size="xs">Live Stream</Badge>
      </CardHeader>

      <CardContent className="p-0 divide-y divide-border-base/70">
        {activities.map((act) => (
          <div
            key={act.id}
            className="p-4 hover:bg-surface-elevated/40 transition-colors flex items-start gap-3"
          >
            <div className="w-7 h-7 rounded-lg bg-surface-elevated border border-border-base flex items-center justify-center shrink-0 mt-0.5">
              {getActivityIcon(act.type)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-text-main truncate">
                  {act.title}
                </span>
                <span className="text-[11px] text-text-faint flex items-center gap-1 shrink-0">
                  <Clock className="w-3 h-3" />
                  {act.timestamp}
                </span>
              </div>
              <p className="text-xs text-text-muted mt-0.5 leading-relaxed">{act.description}</p>
              <div className="flex items-center gap-2 mt-1.5 text-[10px] text-text-faint">
                <Badge variant="default" size="xs">{act.badge}</Badge>
                <span>·</span>
                <span>By {act.author}</span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default RecentActivityFeed;

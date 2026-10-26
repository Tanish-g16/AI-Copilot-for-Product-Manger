import {CsvImportModal} from '../feedback/components/CsvImportModal';
import {feedbackService} from '../../services/feedbackService';
import React, { useState, useEffect } from 'react';
import { useOutletContext, useNavigate, useParams } from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import { dashboardService } from '../../services/dashboardService';
import KpiMetricsGrid from './components/KpiMetricsGrid';
import TopPainPointsList from './components/TopPainPointsList';
import TopFeaturePriorities from './components/TopFeaturePriorities';
import RecentActivityFeed from './components/RecentActivityFeed';
import { ImportFeedbackModal, RunAiAnalysisModal } from './components/QuickActionModal';
import FeedbackTrendChart from '../../components/charts/FeedbackTrendChart';
import SentimentDonutChart from '../../components/charts/SentimentDonutChart';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Skeleton, SkeletonCard } from '../../components/ui/Skeleton';
import {
  Upload,
  Sparkles,
  FileText,
  Bot,
  AlertCircle,
  RefreshCw,
  TrendingUp,
  Layers,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'sonner';

export function DashboardPage() {
  const { currentWorkspace } = useWorkspace();
  const { dateRange } = useOutletContext() || { dateRange: 'last_30_days' };
  const navigate = useNavigate();
  const { workspaceId: routeWsId } = useParams();

  const activeWsId = currentWorkspace?.id || routeWsId || 'ws_001';

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);

  const [importModalOpen, setImportModalOpen] = useState(false);
  const [analysisModalOpen, setAnalysisModalOpen] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await dashboardService.getDashboardOverview(activeWsId, dateRange);
      setDashboardData(data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError(err.message || 'Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeWsId, dateRange]);

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2">
          <div className="space-y-2">
            <Skeleton className="h-8 w-60" />
            <Skeleton className="h-4 w-96" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 w-28" />
            <Skeleton className="h-10 w-32" />
          </div>
        </div>

        {/* KPI Skeletons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>

        {/* Charts Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="h-80 w-full rounded-xl" />
          </div>
          <div>
            <Skeleton className="h-80 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-16 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400 mx-auto flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-text-main">Unable to load dashboard</h3>
        <p className="text-xs text-text-muted max-w-md mx-auto">{error}</p>
        <Button variant="primary" size="sm" onClick={fetchData} leftIcon={<RefreshCw className="w-3.5 h-3.5" />}>
          Try Again
        </Button>
      </div>
    );
  }

  const { kpis, feedbackTrends, sentimentBreakdown, topPainPoints, featurePriorities, recentActivity } =
    dashboardData || {};

  return (
    <div className="space-y-5 animate-in fade-in duration-200">
      {/* Demo Mode Notice Callout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between p-3 sm:px-3.5 sm:py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs gap-2.5 min-w-0">
        <div className="flex items-start sm:items-center gap-2 min-w-0 flex-1">
          <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1 sm:mt-0 animate-pulse" />
          <span className="text-amber-800 dark:text-amber-200 text-xs leading-relaxed">
            <strong className="font-semibold">Demonstration Mode:</strong> Displaying pre-loaded SaaS feedback records, themes, and RICE scoring models.
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-amber-700 dark:text-amber-300 font-medium">
          <span className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/20 whitespace-nowrap">
            Mock Adapter Active
          </span>
          <span className="hidden sm:inline text-text-muted">·</span>
          <span className="text-text-muted whitespace-nowrap">
            FastAPI Server (Port 8000) Disconnected
          </span>
        </div>
      </div>

      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-2 border-b border-border-base/50 min-w-0">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-text-main tracking-tight">
              Product Overview
            </h1>
            <Badge variant="primary" size="xs">
              {currentWorkspace?.name || 'Workspace'}
            </Badge>
            <Badge variant="warning" size="xs" hasDot>
              Demo Data
            </Badge>
            <Badge variant="outline" size="xs" className="text-text-muted border-border-base bg-surface-elevated/50 font-normal">
              FastAPI Architecture Ready · Server Offline
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
            Monitor product health, customer feedback trends, and development priorities.
          </p>
        </div>

        {/* Quick Action buttons with natural flexible wrapping */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-full">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setImportModalOpen(true)}
            leftIcon={<Upload className="w-3.5 h-3.5 text-text-muted" />}
          >
            Import Feedback
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setAnalysisModalOpen(true)}
            leftIcon={<Sparkles className="w-3.5 h-3.5 text-brand" />}
          >
            Run AI Analysis
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate(`/app/${activeWsId}/prds`)}
            leftIcon={<FileText className="w-3.5 h-3.5" />}
          >
            Create PRD
          </Button>

          <Button
            variant="subtle"
            size="sm"
            onClick={() => navigate(`/app/${activeWsId}/copilot`)}
            leftIcon={<Bot className="w-3.5 h-3.5" />}
          >
            Ask Copilot
          </Button>
        </div>
      </div>

      {/* KPI Section */}
      <KpiMetricsGrid kpis={kpis} />

      {/* Main Analytics Section: Feedback Volume Trends & Sentiment */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 min-w-0">
        <Card className="xl:col-span-2 min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Customer Feedback Trends</CardTitle>
              <p className="text-xs text-text-muted">
                Weekly feedback volume and customer sentiment velocity
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant="success" size="xs">
                +14.2% Growth
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <FeedbackTrendChart data={feedbackTrends} />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <div>
              <CardTitle>Sentiment Breakdown</CardTitle>
              <p className="text-xs text-text-muted">
                Aggregated sentiment classification
              </p>
            </div>
            <Badge variant="default" size="xs">
              1,428 Total
            </Badge>
          </CardHeader>
          <CardContent className="pt-2">
            <SentimentDonutChart data={sentimentBreakdown} />
          </CardContent>
        </Card>
      </div>

      {/* Main Discovery & Prioritization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
        <TopPainPointsList painPoints={topPainPoints} workspaceId={activeWsId} />
        <TopFeaturePriorities features={featurePriorities} workspaceId={activeWsId} />
      </div>

      {/* Bottom Section: Recent Activity & AI Strategy Spotlight */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 min-w-0">
        <div className="xl:col-span-2 min-w-0">
          <RecentActivityFeed activities={recentActivity} />
        </div>

        {/* AI Copilot Strategic Recommendation Spotlight */}
        <Card className="bg-gradient-to-br from-surface to-brand-subtle/30 border-brand/30 flex flex-col justify-between min-w-0">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <CardTitle>AI Copilot Strategic Advisory</CardTitle>
                <p className="text-xs text-text-muted">Automated recommendation from active feedback</p>
              </div>
            </div>
            <Badge variant="warning" size="xs">Demo Advisory</Badge>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="p-3.5 bg-surface rounded-xl border border-border-base/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand">
                  Priority Conflict Analysis
                </span>
                <span className="text-[10px] text-text-muted">Simulated LangChain Agent</span>
              </div>
              <p className="text-xs text-text-main leading-relaxed font-medium">
                "Payment failure resolution should be scheduled before dark mode enhancements because the issue directly affects checkout completions across 38% of reported negative feedback."
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-text-muted">
                <span>Confidence score:</span>
                <span className="font-semibold text-text-main font-mono">92%</span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>Evidence link:</span>
                <span className="font-semibold text-brand">184 checkout tickets</span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>Estimated MRR impact:</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">+$34,000 / mo</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                onClick={() => navigate(`/app/${activeWsId}/copilot`)}
              >
                Chat with Copilot
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <CsvImportModal
        isOpen={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onImportSuccess={async rows=>{await feedbackService.importFeedbackBatch(activeWsId,rows);await fetchData()}}
      />

      <RunAiAnalysisModal
        isOpen={analysisModalOpen}
        onClose={() => setAnalysisModalOpen(false)}
        onAnalysisComplete={()=>navigate(`/app/${activeWsId}/insights`)}
      />
    </div>
  );
}

export default DashboardPage;

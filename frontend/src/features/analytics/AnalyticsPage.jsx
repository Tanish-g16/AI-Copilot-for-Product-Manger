import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import analyticsService from '../../services/analyticsService';
import { AnalyticsKpis } from './components/AnalyticsKpis';
import { UserGrowthChart } from './components/UserGrowthChart';
import { RetentionCohortChart } from './components/RetentionCohortChart';
import { FeatureAdoptionChart } from './components/FeatureAdoptionChart';
import { ConversionFunnelChart } from './components/ConversionFunnelChart';
import { ChurnAnalyticsCard } from './components/ChurnAnalyticsCard';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import {
  BarChart3,
  Calendar,
  Download,
  RotateCcw,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { toast } from 'sonner';

export function AnalyticsPage() {
  const { workspaceId: routeWsId } = useParams();
  const { currentWorkspace } = useWorkspace();
  const activeWsId = currentWorkspace?.id || routeWsId || 'ws_001';

  const [dateRange, setDateRange] = useState('last_30_days');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const res = await analyticsService.fetchAnalytics(activeWsId, dateRange);
      setData(res);
    } catch (err) {
      console.error('Failed to load analytics:', err);
      toast.error('Failed to load analytics telemetry');
    } finally {
      setLoading(false);
    }
  }, [activeWsId, dateRange]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  const handleExportReport = () => {
    if (!data) return;
    const reportJson = JSON.stringify(data, null, 2);
    const blob = new Blob([reportJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `product_analytics_${activeWsId}_${dateRange}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Analytics report exported successfully');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto min-w-0">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-text-main sm:text-2xl">
              Product Analytics & Telemetry
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-brand/10 text-brand border border-brand/20">
              Module 3 · Active
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            Track user growth velocity, 90-day retention cohorts, feature adoption rates, and subscription funnel health.
          </p>
        </div>

        {/* Toolbar: Date Range Filter + Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="w-40">
            <Select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              options={[
                { value: 'last_7_days', label: 'Last 7 Days' },
                { value: 'last_30_days', label: 'Last 30 Days' },
                { value: 'last_90_days', label: 'Last 90 Days' },
                { value: 'year_to_date', label: 'Year to Date' },
              ]}
              className="text-xs"
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={loadAnalytics}
            disabled={loading}
            className="text-xs"
            title="Refresh Metrics"
          >
            <RotateCcw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportReport}
            className="text-xs"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export Report
          </Button>
        </div>
      </div>

      {/* KPI Metrics Overview Grid */}
      <AnalyticsKpis kpis={data?.kpis} loading={loading} />

      {/* Primary Analytics Charts Row: Growth & Cohorts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
        <div className="min-w-0">
          <UserGrowthChart data={data?.userGrowth || []} />
        </div>
        <div className="min-w-0">
          <RetentionCohortChart cohorts={data?.retentionCohorts || []} />
        </div>
      </div>

      {/* Secondary Analytics Row: Feature Adoption & Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-w-0">
        <div className="min-w-0">
          <FeatureAdoptionChart features={data?.featureAdoptions || []} />
        </div>
        <div className="min-w-0">
          <ConversionFunnelChart funnel={data?.conversionFunnel || []} />
        </div>
      </div>

      {/* Churn & Revenue Health Card */}
      <div className="min-w-0">
        <ChurnAnalyticsCard churnData={data?.churnBreakdown || []} />
      </div>
    </div>
  );
}

export default AnalyticsPage;

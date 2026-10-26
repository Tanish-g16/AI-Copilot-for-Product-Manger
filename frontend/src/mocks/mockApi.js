import {productService} from '../services/productService.js';
import {rice,themes} from '../domain/product.js';
import {
  mockWorkspaces,
  mockCurrentUser,
  mockKpis,
  mockFeedbackTrends,
  mockSentimentBreakdown,
  mockTopPainPoints,
  mockFeaturePriorities,
  mockRecentActivity,
  mockNotifications,
  mockGlobalSearchResults
} from './data/mockData.js';
import { mockStorage } from './mockStorage.js';

// Simulated network delay
const delay = (ms = 280) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockApi = {
  async getWorkspaces() {
    await delay(150);
    return mockWorkspaces.map((w) => {
      const fb = mockStorage.getFeedback(w.id);
      const tcks = mockStorage.getTickets(w.id);
      return {
        ...w,
        feedbackCount: fb.length,
        ticketCount: tcks.length,
        openTicketCount: tcks.filter((t) => t.status === 'open').length,
      };
    });
  },

  async getCurrentUser() {
    await delay(100);
    return { ...mockCurrentUser };
  },

  async getDashboardOverview(workspaceId = 'ws_001', dateRange = 'last_30_days') {
    await delay(250);
    const workspaces = await this.getWorkspaces();
    const workspace = workspaces.find((w) => w.id === workspaceId) || workspaces[0];

    const fbList = mockStorage.getFeedback(workspaceId);
    const tckList = mockStorage.getTickets(workspaceId);

    const total = fbList.length;
    const positive = fbList.filter((f) => f.sentiment === 'positive').length;
    const neutral = fbList.filter((f) => f.sentiment === 'neutral').length;
    const negative = fbList.filter((f) => f.sentiment === 'negative').length;

    const posPct = total > 0 ? Math.round((positive / total) * 100) : 0;
    const neuPct = total > 0 ? Math.round((neutral / total) * 100) : 0;
    const negPct = total > 0 ? 100 - posPct - neuPct : 0;

    const criticalCount = tckList.filter((t) => t.severity === 'critical').length;
    const highCount = tckList.filter((t) => t.severity === 'high').length;
    const urgentIncidents = criticalCount + highCount;

    const dynamicKpis = {
      ...mockKpis,
      totalFeedback: {
        value: total.toLocaleString(),
        rawValue: total,
        change: '+14.2%',
        isPositiveTrend: true,
        comparison: 'vs last 30 days',
        breakdown: `${posPct}% positive sentiment`,
      },
      criticalPainPoints: {
        value: `${urgentIncidents || mockKpis.criticalPainPoints.rawValue}`,
        rawValue: urgentIncidents || mockKpis.criticalPainPoints.rawValue,
        change: '+2 new',
        isPositiveTrend: false,
        comparison: 'active urgent incidents',
        breakdown: `${criticalCount} Critical, ${highCount} High`,
      },
    };

    const dynamicSentimentBreakdown = [
      { name: 'Positive', value: positive, percentage: posPct, color: '#15966A' },
      { name: 'Neutral', value: neutral, percentage: neuPct, color: '#94A3B8' },
      { name: 'Negative', value: negative, percentage: negPct, color: '#DC4C4C' },
    ];

    const features=await productService.list(workspaceId,'features');
    return {
      workspace,
      dateRange,
      kpis: dynamicKpis,
      feedbackTrends: mockFeedbackTrends,
      sentimentBreakdown: dynamicSentimentBreakdown,
      topPainPoints: themes(fbList).filter(t=>t.negative>0).slice(0,4).map((t,i)=>({id:t.id,rank:i+1,title:t.title,severity:t.severity,mentions:t.evidence.length,evidence:t.evidence[0].content,trend:'Current feedback',affectedFeature:t.category})),
      featurePriorities: [...features].sort((a,b)=>rice(b)-rice(a)).slice(0,4).map((f,i)=>({...f,riceScore:rice(f),priority:`P${i+1}`,demandCount:f.evidenceIds.length,confidence:f.confidence/100})),
      recentActivity: mockRecentActivity,
      updatedAt: new Date().toISOString(),
      isDemoData: true
    };
  },

  async getNotifications() {
    await delay(120);
    return [...mockNotifications];
  },

  async searchWorkspace(query) {
    await delay(180);
    if (!query || query.trim().length === 0) return [];
    const q = query.toLowerCase();

    return mockGlobalSearchResults.map((category) => ({
      ...category,
      items: category.items.filter((item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
      )
    })).filter((cat) => cat.items.length > 0);
  },

  async runAiAnalysis(workspaceId) {
    await delay(800);
    return {
      status: 'completed',
      analyzedCount: 184,
      newPainPointsDetected: 2,
      newThemes: ['Payment 3DS Gateway', 'Export Metadata Pipeline'],
      timestamp: new Date().toISOString()
    };
  }
};

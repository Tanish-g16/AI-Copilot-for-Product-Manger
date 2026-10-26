export const mockWorkspaces = [
  {
    id: 'ws_001',
    name: 'Nexus Cloud SaaS',
    slug: 'nexus-cloud',
    role: 'Owner',
    plan: 'Enterprise',
    activeUsers: '14,820',
    feedbackCount: 12,
    ticketCount: 8,
    activeRoadmapCount: 8,
    iconColor: '#4254D8',
    description: 'B2B Workflow Automation & Analytics Suite'
  },
  {
    id: 'ws_002',
    name: 'Pulse Mobile App',
    slug: 'pulse-mobile',
    role: 'Admin',
    plan: 'Pro',
    activeUsers: '8,420',
    feedbackCount: 7,
    ticketCount: 4,
    activeRoadmapCount: 5,
    iconColor: '#15966A',
    description: 'iOS & Android Health Tracker Platform'
  },
  {
    id: 'ws_003',
    name: 'Fintech Flow Gateway',
    slug: 'fintech-flow',
    role: 'Member',
    plan: 'Enterprise',
    activeUsers: '32,150',
    feedbackCount: 9,
    ticketCount: 6,
    activeRoadmapCount: 12,
    iconColor: '#3678E9',
    description: 'Cross-Border Merchant Payment Processing'
  }
];

export const mockCurrentUser = {
  id: 'usr_01',
  name: 'Alex Morgan',
  email: 'alex.morgan@nexuscloud.io',
  role: 'Principal Product Manager',
  workspaceRole: 'Owner',
  avatar: 'AM',
  timeZone: 'UTC-5 (EST)'
};

export const mockKpis = {
  totalFeedback: {
    value: '12',
    rawValue: 12,
    change: '+14.2%',
    isPositiveTrend: true,
    comparison: 'vs last 30 days',
    breakdown: '64% positive sentiment'
  },
  criticalPainPoints: {
    value: '4',
    rawValue: 4,
    change: '+2 new',
    isPositiveTrend: false,
    comparison: 'detected this week',
    breakdown: '2 High Severity alerts'
  },
  featureOpportunities: {
    value: '19',
    rawValue: 19,
    change: '+5 identified',
    isPositiveTrend: true,
    comparison: 'from feedback clusters',
    breakdown: '5 Ready for RICE scoring'
  },
  activeRoadmapItems: {
    value: '8',
    rawValue: 8,
    change: 'On schedule',
    isPositiveTrend: true,
    comparison: '3 shipping in Q4',
    breakdown: '87% engineering velocity'
  }
};

export const mockFeedbackTrends = [
  { week: 'W1 (Sep 01)', total: 184, positive: 114, neutral: 45, negative: 25 },
  { week: 'W2 (Sep 08)', total: 210, positive: 132, neutral: 48, negative: 30 },
  { week: 'W3 (Sep 15)', total: 245, positive: 152, neutral: 52, negative: 41 },
  { week: 'W4 (Sep 22)', total: 228, positive: 146, neutral: 50, negative: 32 },
  { week: 'W5 (Sep 29)', total: 275, positive: 178, neutral: 55, negative: 42 },
  { week: 'W6 (Oct 06)', total: 286, positive: 192, neutral: 50, negative: 44 }
];

export const mockSentimentBreakdown = [
  { name: 'Positive', value: 914, percentage: 64, color: '#15966A' },
  { name: 'Neutral', value: 300, percentage: 21, color: '#94A3B8' },
  { name: 'Negative', value: 214, percentage: 15, color: '#DC4C4C' }
];

export const mockTopPainPoints = [
  {
    id: 'pp_001',
    rank: 1,
    title: 'Checkout Timeout & 3DS Authentication Failure',
    severity: 'Critical',
    mentions: 184,
    trend: 'Increasing (+28%)',
    trendDirection: 'up',
    evidence: '38% of checkout failure tickets report SMS 3DS verification timeout on Safari iOS.',
    affectedFeature: 'Payment Gateway Integration',
    opportunityId: 'feat_001',
    opportunityTitle: 'One-Click Checkout & Resilient Gateway',
    recommendedAction: 'Prioritize P0 RICE review and generate PRD for fallback checkout flow'
  },
  {
    id: 'pp_002',
    rank: 2,
    title: 'Slow Dashboard Rendering on Large Datasets',
    severity: 'High',
    mentions: 142,
    trend: 'Stable',
    trendDirection: 'neutral',
    evidence: 'Analytics dashboard takes >4.2 seconds to load when workspace has over 5,000 active seats.',
    affectedFeature: 'Product Analytics & Reporting',
    opportunityId: 'feat_002',
    opportunityTitle: 'Virtual Table Rendering & Query Caching',
    recommendedAction: 'Implement TanStack Virtual windowing and server-side pagination'
  },
  {
    id: 'pp_003',
    rank: 3,
    title: 'CSV Export Omits Custom Metadata Tags',
    severity: 'Medium',
    mentions: 96,
    trend: 'Decreasing (-8%)',
    trendDirection: 'down',
    evidence: 'Enterprise BI analysts unable to export custom user properties into Snowflake.',
    affectedFeature: 'Data Export Engine',
    opportunityId: 'feat_005',
    opportunityTitle: 'Flexible BI Export Pipeline',
    recommendedAction: 'Expand CSV export schema to include user-defined taxonomy keys'
  },
  {
    id: 'pp_004',
    rank: 4,
    title: 'Mobile Push Notifications Delayed by >15 Mins',
    severity: 'Medium',
    mentions: 74,
    trend: 'Increasing (+12%)',
    trendDirection: 'up',
    evidence: 'Real-time alert notifications queued on APNS during peak morning usage hours.',
    affectedFeature: 'Notification Service',
    opportunityId: 'feat_004',
    opportunityTitle: 'APNS Real-Time WebSocket Channel',
    recommendedAction: 'Investigate message queue worker concurrency and priority lanes'
  }
];

export const mockFeaturePriorities = [
  {
    id: 'feat_001',
    title: 'One-Click Checkout & Resilient Gateway',
    category: 'Monetization',
    reach: 8500,
    impact: 3.0,
    confidence: 0.9,
    effort: 2.0,
    riceScore: 11475,
    status: 'PRD Ready',
    priority: 'P0 - Critical',
    demandCount: 184,
    linkedPainPointId: 'pp_001'
  },
  {
    id: 'feat_002',
    title: 'Analytics Query Caching & Virtualization',
    category: 'Performance',
    reach: 12000,
    impact: 2.0,
    confidence: 0.8,
    effort: 3.0,
    riceScore: 6400,
    status: 'Prioritized',
    priority: 'P1 - High',
    demandCount: 142,
    linkedPainPointId: 'pp_002'
  },
  {
    id: 'feat_003',
    title: 'Automated AI Customer Feedback Tagger',
    category: 'AI Copilot',
    reach: 5000,
    impact: 2.0,
    confidence: 0.85,
    effort: 2.0,
    riceScore: 4250,
    status: 'Discovery',
    priority: 'P1 - High',
    demandCount: 88,
    linkedPainPointId: null
  },
  {
    id: 'feat_004',
    title: 'APNS Real-Time WebSocket Channel',
    category: 'Reliability',
    reach: 4200,
    impact: 2.0,
    confidence: 0.8,
    effort: 2.0,
    riceScore: 3360,
    status: 'In Review',
    priority: 'P2 - Medium',
    demandCount: 74,
    linkedPainPointId: 'pp_004'
  },
  {
    id: 'feat_005',
    title: 'Flexible BI Export Pipeline (Snowflake/BigQuery)',
    category: 'Enterprise',
    reach: 2400,
    impact: 2.0,
    confidence: 0.8,
    effort: 2.0,
    riceScore: 1920,
    status: 'Backlog',
    priority: 'P2 - Medium',
    demandCount: 96,
    linkedPainPointId: 'pp_003'
  }
];

export const mockRecentActivity = [
  {
    id: 'act_001',
    type: 'ai_analysis',
    title: 'AI Feedback Analysis Completed',
    description: 'Processed 184 new tickets; detected spike in payment timeout themes.',
    timestamp: '12 minutes ago',
    badge: 'AI Engine',
    author: 'LangChain Agent'
  },
  {
    id: 'act_002',
    type: 'prd_created',
    title: 'PRD Created: One-Click Checkout',
    description: 'Alex Morgan generated a 17-section PRD with acceptance criteria.',
    timestamp: '1 hour ago',
    badge: 'PRD Studio',
    author: 'Alex Morgan'
  },
  {
    id: 'act_003',
    type: 'prioritization',
    title: 'RICE Score Updated',
    description: 'Analytics Virtualization recalculated with Confidence 0.8 (Score: 6,400).',
    timestamp: '3 hours ago',
    badge: 'Prioritization',
    author: 'Alex Morgan'
  },
  {
    id: 'act_004',
    type: 'roadmap',
    title: 'Roadmap Milestone Scheduled',
    description: 'Moved "One-Click Checkout" to Sprint 42 (Target: Nov 15, 2026).',
    timestamp: '5 hours ago',
    badge: 'Roadmap',
    author: 'Engineering Lead'
  },
  {
    id: 'act_005',
    type: 'feedback_imported',
    title: 'Imported 350 Customer Tickets',
    description: 'Zendesk integration CSV ingested into Nexus Cloud workspace.',
    timestamp: 'Yesterday',
    badge: 'Feedback',
    author: 'Alex Morgan'
  }
];

export const mockNotifications = [
  {
    id: 'notif_001',
    title: 'Spike in Checkout Failures',
    message: 'AI detected a 28% increase in payment failure feedback in the last 48 hours.',
    time: '15m ago',
    unread: true,
    type: 'warning'
  },
  {
    id: 'notif_002',
    title: 'PRD Ready for Review',
    message: 'PRD for One-Click Checkout & Resilient Gateway has all sections drafted.',
    time: '1h ago',
    unread: true,
    type: 'info'
  },
  {
    id: 'notif_003',
    title: 'Weekly Feedback Digest',
    message: '1,428 total pieces of feedback summarized across Zendesk and G2.',
    time: '4h ago',
    unread: false,
    type: 'success'
  }
];

export const mockGlobalSearchResults = [
  {
    category: 'Pain Points',
    items: [
      { id: 'pp_001', title: 'Checkout Timeout & 3DS Authentication Failure', subtitle: 'Critical Severity · 184 mentions', link: '/app/ws_001/insights' },
      { id: 'pp_002', title: 'Slow Dashboard Rendering on Large Datasets', subtitle: 'High Severity · 142 mentions', link: '/app/ws_001/insights' }
    ]
  },
  {
    category: 'Features & RICE',
    items: [
      { id: 'feat_001', title: 'One-Click Checkout & Resilient Gateway', subtitle: 'RICE Score: 11,475 · P0 Critical', link: '/app/ws_001/prioritization' },
      { id: 'feat_002', title: 'Analytics Query Caching & Virtualization', subtitle: 'RICE Score: 6,400 · P1 High', link: '/app/ws_001/prioritization' }
    ]
  },
  {
    category: 'PRDs',
    items: [
      { id: 'prd_001', title: 'PRD: One-Click Instant Checkout & Resilient Gateway', subtitle: 'Status: Draft · 17 Sections', link: '/app/ws_001/prds' },
      { id: 'prd_002', title: 'PRD: Virtual Table Rendering & Analytics Optimization', subtitle: 'Status: In Review · 14 Sections', link: '/app/ws_001/prds' }
    ]
  },
  {
    category: 'Feedback Records',
    items: [
      { id: 'fb_101', title: '"Stripe payment failed on mobile Safari checkout"', subtitle: 'Customer: Acme Payments · Negative', link: '/app/ws_001/feedback' },
      { id: 'fb_102', title: '"Love the new AI summary dashboard!"', subtitle: 'Customer: Beta User · Positive', link: '/app/ws_001/feedback' }
    ]
  }
];

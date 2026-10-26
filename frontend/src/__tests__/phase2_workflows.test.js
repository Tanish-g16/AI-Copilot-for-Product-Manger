import { describe, it, before, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// Mock localStorage for Node test runner
const localStorageStore = {};
globalThis.localStorage = {
  getItem: (key) => localStorageStore[key] || null,
  setItem: (key, value) => { localStorageStore[key] = String(value); },
  removeItem: (key) => { delete localStorageStore[key]; },
  clear: () => { Object.keys(localStorageStore).forEach((k) => delete localStorageStore[k]); },
};

// Import services and mock storage
import { mockStorage } from '../mocks/mockStorage.js';
import { mockApi } from '../mocks/mockApi.js';
import { feedbackService } from '../services/feedbackService.js';
import { ticketService } from '../services/ticketService.js';
import { analyticsService } from '../services/analyticsService.js';

describe('AI Product Manager Copilot - Phase 2 Functional Verification', () => {
  beforeEach(() => {
    globalThis.localStorage.clear();
  });

  describe('1. Customer Feedback Management Workflows', () => {
    it('should create new feedback and persist to workspace storage', async () => {
      const initial = await feedbackService.fetchFeedback('ws_001');
      assert.equal(initial.pagination.total, 12, 'ws_001 should have 12 seed records');

      const newRecord = {
        customerName: 'Alice Walker',
        customerEmail: 'alice@example.com',
        company: 'Walker Enterprises',
        content: 'Exporting raw feedback to CSV would speed up weekly executive meetings.',
        source: 'intercom',
        category: 'data_export',
        sentiment: 'positive',
        priority: 'medium',
        status: 'open',
      };

      const created = await feedbackService.createFeedback('ws_001', newRecord);
      assert.ok(created.id, 'Created feedback must have an ID');
      assert.equal(created.customerName, 'Alice Walker');

      const afterCreate = await feedbackService.fetchFeedback('ws_001');
      assert.equal(afterCreate.pagination.total, 13, 'Total feedback must be 13 after addition');
      assert.equal(afterCreate.items[0].id, created.id, 'Newest item should appear first');
    });

    it('should edit existing feedback and update storage', async () => {
      const list = await feedbackService.fetchFeedback('ws_001');
      const targetId = list.items[0].id;

      const updated = await feedbackService.updateFeedback('ws_001', targetId, {
        content: 'Updated content regarding checkout verification timeout.',
        priority: 'critical',
        status: 'in_review',
      });

      assert.equal(updated.content, 'Updated content regarding checkout verification timeout.');
      assert.equal(updated.priority, 'critical');

      const refetched = await feedbackService.fetchFeedback('ws_001');
      const found = refetched.items.find((i) => i.id === targetId);
      assert.equal(found.priority, 'critical');
      assert.equal(found.status, 'in_review');
    });

    it('should delete feedback and remove from workspace storage', async () => {
      const list = await feedbackService.fetchFeedback('ws_001');
      const initialCount = list.pagination.total;
      const targetId = list.items[0].id;

      const deleteRes = await feedbackService.deleteFeedback('ws_001', targetId);
      assert.equal(deleteRes.success, true);

      const afterDelete = await feedbackService.fetchFeedback('ws_001');
      assert.equal(afterDelete.pagination.total, initialCount - 1);
      assert.ok(!afterDelete.items.some((i) => i.id === targetId), 'Deleted item must not exist in storage');
    });

    it('should filter feedback by search text, sentiment, and category', async () => {
      // Search test
      const searchRes = await feedbackService.fetchFeedback('ws_001', { search: 'Safari' });
      assert.ok(searchRes.items.length >= 1, 'Search for Safari should return at least 1 record');
      searchRes.items.forEach((item) => {
        const text = `${item.content} ${item.customerName} ${item.company}`.toLowerCase();
        assert.ok(text.includes('safari'), 'Matching item must contain query text');
      });

      // Sentiment filter test
      const positiveRes = await feedbackService.fetchFeedback('ws_001', { sentiment: 'positive' });
      assert.ok(positiveRes.items.every((i) => i.sentiment === 'positive'), 'All filtered items must be positive');

      // Category filter test
      const paymentsRes = await feedbackService.fetchFeedback('ws_001', { category: 'payments' });
      assert.ok(paymentsRes.items.every((i) => i.category === 'payments'), 'All filtered items must be in payments category');
    });

    it('should handle batch CSV ingestion and persist records', async () => {
      const csvBatch = [
        {
          customerName: 'CSV Ingest User 1',
          customerEmail: 'user1@csvtest.com',
          company: 'CSV Test Co',
          content: 'Batch imported item number 1 from Zendesk archive',
          source: 'csv',
          sentiment: 'neutral',
          category: 'ui_ux',
          priority: 'low',
          status: 'open',
        },
        {
          customerName: 'CSV Ingest User 2',
          customerEmail: 'user2@csvtest.com',
          company: 'CSV Test Co',
          content: 'Batch imported item number 2 from Zendesk archive',
          source: 'csv',
          sentiment: 'positive',
          category: 'performance',
          priority: 'medium',
          status: 'open',
        },
      ];

      const importRes = await feedbackService.importFeedbackBatch('ws_001', csvBatch);
      assert.equal(importRes.importedCount, 2, 'Batch count should be 2');

      const afterImport = await feedbackService.fetchFeedback('ws_001');
      assert.equal(afterImport.pagination.total, 14, 'Total items should increase from 12 to 14');
    });
  });

  describe('2. Dashboard Synchronization & Workspace Isolation', () => {
    it('should compute workspace counts dynamically from actual records without hardcoded numbers', async () => {
      const workspaces = await mockApi.getWorkspaces();
      assert.equal(workspaces.length, 3);

      const ws1 = workspaces.find((w) => w.id === 'ws_001');
      const ws2 = workspaces.find((w) => w.id === 'ws_002');
      const ws3 = workspaces.find((w) => w.id === 'ws_003');

      assert.equal(ws1.feedbackCount, 12, 'ws_001 must have 12 feedback items');
      assert.equal(ws1.ticketCount, 8, 'ws_001 must have 8 tickets');

      assert.equal(ws2.feedbackCount, 7, 'ws_002 must have 7 feedback items');
      assert.equal(ws2.ticketCount, 4, 'ws_002 must have 4 tickets');

      assert.equal(ws3.feedbackCount, 9, 'ws_003 must have 9 feedback items');
      assert.equal(ws3.ticketCount, 6, 'ws_003 must have 6 tickets');
    });

    it('should reflect actual feedback counts on dashboard overview KPIs and sentiment breakdown', async () => {
      const overview = await mockApi.getDashboardOverview('ws_001');
      assert.equal(overview.kpis.totalFeedback.rawValue, 12, 'Dashboard totalFeedback KPI rawValue must equal 12');
      assert.equal(overview.kpis.totalFeedback.value, '12', 'Dashboard totalFeedback formatted value must be 12');

      const totalSentimentCount = overview.sentimentBreakdown.reduce((sum, s) => sum + s.value, 0);
      assert.equal(totalSentimentCount, 12, 'Sentiment breakdown total sum must equal 12');
    });

    it('should isolate mutations strictly to the target workspace', async () => {
      // Add feedback to ws_002
      await feedbackService.createFeedback('ws_002', {
        customerName: 'Pulse User',
        customerEmail: 'pulse@user.com',
        company: 'Pulse Co',
        content: 'New feedback strictly for workspace 2',
        source: 'app_store',
        category: 'performance',
        sentiment: 'negative',
        priority: 'high',
        status: 'open',
      });

      const ws1List = await feedbackService.fetchFeedback('ws_001');
      const ws2List = await feedbackService.fetchFeedback('ws_002');

      assert.equal(ws1List.pagination.total, 12, 'ws_001 must remain at 12 records');
      assert.equal(ws2List.pagination.total, 8, 'ws_002 must increase from 7 to 8 records');
    });
  });

  describe('3. Support Tickets Management Workflows', () => {
    it('should create new ticket with SLA status and validate initial state', async () => {
      const initial = await ticketService.fetchTickets('ws_001');
      assert.equal(initial.pagination.total, 8, 'Initial ticket count should be 8');

      const newTicket = {
        title: 'Memory leak in real-time WebSockets feed',
        customer: 'Devin Scott',
        customerEmail: 'devin@echolabs.dev',
        company: 'Echo Labs',
        category: 'performance',
        severity: 'high',
        priority: 'P1 - High',
        status: 'open',
        assignee: 'Sarah Chen',
        description: 'Memory profile climbs by 400MB after 30 minutes of live stream ingestion.',
      };

      const created = await ticketService.createTicket('ws_001', newTicket);
      assert.ok(created.id.startsWith('TCK-'), 'Ticket ID must start with TCK-');
      assert.ok(created.slaDue, 'Created ticket must have SLA countdown target');

      const afterCreate = await ticketService.fetchTickets('ws_001');
      assert.equal(afterCreate.pagination.total, 9);
      assert.equal(afterCreate.items[0].id, created.id);
    });

    it('should update ticket status and reassign engineer', async () => {
      const list = await ticketService.fetchTickets('ws_001');
      const target = list.items[0];

      const updated = await ticketService.updateTicket('ws_001', target.id, {
        status: 'in_progress',
        assignee: 'Alex Morgan',
      });

      assert.equal(updated.status, 'in_progress');
      assert.equal(updated.assignee, 'Alex Morgan');

      const stats = await ticketService.getTicketStats('ws_001');
      assert.ok(stats.inProgress >= 1, 'In-progress stats must reflect update');
    });

    it('should delete ticket and update aggregate statistics', async () => {
      const list = await ticketService.fetchTickets('ws_001');
      const initialTotal = list.pagination.total;
      const targetId = list.items[0].id;

      await ticketService.deleteTicket('ws_001', targetId);

      const afterDelete = await ticketService.fetchTickets('ws_001');
      assert.equal(afterDelete.pagination.total, initialTotal - 1);

      const stats = await ticketService.getTicketStats('ws_001');
      assert.equal(stats.total, initialTotal - 1);
    });
  });

  describe('4. Product Analytics Telemetry & Date Range Filtering', () => {
    it('should update user growth data points and KPIs across all date range selections', async () => {
      const ranges = ['last_7_days', 'last_30_days', 'last_90_days', 'year_to_date'];

      for (const range of ranges) {
        const data = await analyticsService.fetchAnalytics('ws_001', range);
        assert.ok(data.kpis, `KPIs must exist for ${range}`);
        assert.ok(data.userGrowth && data.userGrowth.length > 0, `User growth chart data must exist for ${range}`);
        assert.equal(data.dateRange, range);

        if (range === 'last_7_days') {
          assert.equal(data.userGrowth.length, 7, '7-day range should have 7 daily points');
          assert.equal(data.kpis.activeUsers.period, 'vs previous 7d');
        } else if (range === 'last_90_days') {
          assert.equal(data.userGrowth.length, 8, '90-day range should have 8 bi-weekly intervals');
          assert.equal(data.kpis.activeUsers.period, 'vs last quarter');
        } else if (range === 'year_to_date') {
          assert.equal(data.userGrowth.length, 6, 'YTD range should have 6 monthly intervals');
          assert.equal(data.kpis.activeUsers.period, 'since Jan 1, 2026');
        }
      }
    });

    it('should provide complete retention cohort and funnel telemetry', async () => {
      const data = await analyticsService.fetchAnalytics('ws_001');
      assert.ok(data.retentionCohorts.length >= 6, 'Retention cohorts should have at least 6 cohort rows');
      assert.ok(data.featureAdoptions.length >= 6, 'Feature adoption ranking must include all 6 core modules');
      assert.equal(data.conversionFunnel.length, 5, 'Conversion funnel must have 5 sequential stages');
      assert.equal(data.conversionFunnel[0].percentage, 100, 'Stage 1 conversion starts at 100%');
    });
  });
});

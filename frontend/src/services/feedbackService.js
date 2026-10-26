import apiClient from './apiClient.js';
import { mockStorage } from '../mocks/mockStorage.js';

const isMock =
  typeof import.meta === 'undefined' ||
  import.meta.env?.VITE_USE_MOCK_API !== 'false';
const delay = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

export const feedbackService = {
  async fetchFeedback(workspaceId = 'ws_001', params = {}) {
    if (isMock) {
      await delay(180);
      let list = mockStorage.getFeedback(workspaceId);

      // Search filtering
      if (params.search) {
        const q = params.search.toLowerCase();
        list = list.filter(
          (item) =>
            item.customerName?.toLowerCase().includes(q) ||
            item.company?.toLowerCase().includes(q) ||
            item.content?.toLowerCase().includes(q) ||
            item.id?.toLowerCase().includes(q)
        );
      }

      // Source filter
      if (params.source && params.source !== 'all') {
        list = list.filter((item) => item.source === params.source);
      }

      // Sentiment filter
      if (params.sentiment && params.sentiment !== 'all') {
        list = list.filter((item) => item.sentiment === params.sentiment);
      }

      // Category filter
      if (params.category && params.category !== 'all') {
        list = list.filter((item) => item.category === params.category);
      }

      // Priority filter
      if (params.priority && params.priority !== 'all') {
        list = list.filter((item) => item.priority === params.priority);
      }

      // Status filter
      if (params.status && params.status !== 'all') {
        list = list.filter((item) => item.status === params.status);
      }

      // Sorting
      const sortBy = params.sortBy || 'createdAt';
      const sortOrder = params.sortOrder || 'desc';
      list.sort((a, b) => {
        let valA = a[sortBy] || '';
        let valB = b[sortBy] || '';
        if (sortOrder === 'asc') {
          return valA > valB ? 1 : -1;
        }
        return valA < valB ? 1 : -1;
      });

      // Pagination
      const page = parseInt(params.page, 10) || 1;
      const pageSize = parseInt(params.pageSize, 10) || 8;
      const total = list.length;
      const start = (page - 1) * pageSize;
      const items = list.slice(start, start + pageSize);

      return {
        items,
        pagination: {
          page,
          pageSize,
          total,
          totalPages: Math.ceil(total / pageSize) || 1,
        },
      };
    }

    const response = await apiClient.get(`/api/v1/workspaces/${workspaceId}/feedback`, {
      params,
    });
    return response.data;
  },

  async getFeedbackStats(workspaceId = 'ws_001') {
    if (isMock) {
      await delay(120);
      const list = mockStorage.getFeedback(workspaceId);
      const total = list.length;
      const positive = list.filter((f) => f.sentiment === 'positive').length;
      const negative = list.filter((f) => f.sentiment === 'negative').length;
      const neutral = list.filter((f) => f.sentiment === 'neutral').length;
      const unresolved = list.filter((f) => f.status === 'open' || f.status === 'in_review').length;
      const highPriority = list.filter((f) => f.priority === 'high').length;

      return {
        total,
        positive,
        positiveRate: total ? Math.round((positive / total) * 100) : 0,
        negative,
        negativeRate: total ? Math.round((negative / total) * 100) : 0,
        neutral,
        unresolved,
        highPriority,
        newThisWeek: 5,
      };
    }

    const response = await apiClient.get(`/api/v1/workspaces/${workspaceId}/feedback/stats`);
    return response.data;
  },

  async createFeedback(workspaceId = 'ws_001', data) {
    if (isMock) {
      await delay(250);
      const list = mockStorage.getFeedback(workspaceId);
      const newFeedback = {
        ...data,
        id: `fb_${crypto.randomUUID()}`,
        createdAt: new Date().toISOString(),
        aiAnalysisStatus: 'pending',
      };
      const updated = [newFeedback, ...list];
      mockStorage.saveFeedback(workspaceId, updated);
      return newFeedback;
    }

    const response = await apiClient.post(`/api/v1/workspaces/${workspaceId}/feedback`, data);
    return response.data;
  },

  async updateFeedback(workspaceId = 'ws_001', feedbackId, data) {
    if (isMock) {
      await delay(200);
      const list = mockStorage.getFeedback(workspaceId);
      const index = list.findIndex((f) => f.id === feedbackId);
      if (index === -1) throw new Error('Feedback not found');
      const updatedItem = { ...list[index], ...data, updatedAt: new Date().toISOString() };
      list[index] = updatedItem;
      mockStorage.saveFeedback(workspaceId, list);
      return updatedItem;
    }

    const response = await apiClient.put(
      `/api/v1/workspaces/${workspaceId}/feedback/${feedbackId}`,
      data
    );
    return response.data;
  },

  async deleteFeedback(workspaceId = 'ws_001', feedbackId) {
    if (isMock) {
      await delay(180);
      const list = mockStorage.getFeedback(workspaceId);
      const updated = list.filter((f) => f.id !== feedbackId);
      mockStorage.saveFeedback(workspaceId, updated);
      return { success: true };
    }

    const response = await apiClient.delete(
      `/api/v1/workspaces/${workspaceId}/feedback/${feedbackId}`
    );
    return response.data;
  },

  async importFeedbackBatch(workspaceId = 'ws_001', importedRecords) {
    if (isMock) {
      await delay(450);
      const list = mockStorage.getFeedback(workspaceId);
      const mapped = importedRecords.map((r, i) => ({
        id: `fb_imp_${crypto.randomUUID()}`,
        customerName: r.customerName || 'Anonymous Customer',
        customerEmail: r.customerEmail || 'user@example.com',
        company: r.company || 'Enterprise Account',
        content: r.content || r.feedback || '',
        source: r.source || 'csv',
        sentiment: r.sentiment || 'neutral',
        category: r.category || 'general',
        priority: r.priority || 'medium',
        status: 'open',
        associatedTheme: r.associatedTheme || 'Imported Feedback',
        relatedFeature: null,
        aiAnalysisStatus: 'pending',
        createdAt: r.createdAt || new Date().toISOString(),
      }));

      const updated = [...mapped, ...list];
      mockStorage.saveFeedback(workspaceId, updated);
      return {
        importedCount: mapped.length,
        status: 'completed',
      };
    }

    const response = await apiClient.post(
      `/api/v1/workspaces/${workspaceId}/feedback/import`,
      { items: importedRecords }
    );
    return response.data;
  },
};

export default feedbackService;

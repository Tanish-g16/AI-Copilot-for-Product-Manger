import apiClient from './apiClient';
import { mockApi } from '../mocks/mockApi';

const isMock = import.meta.env.VITE_USE_MOCK_API !== 'false';

export const dashboardService = {
  async getDashboardOverview(workspaceId, dateRange = 'last_30_days') {
    if (isMock) {
      return mockApi.getDashboardOverview(workspaceId, dateRange);
    }
    const response = await apiClient.get(`/api/v1/workspaces/${workspaceId}/analytics/overview`, {
      params: { date_range: dateRange }
    });
    return response.data;
  },

  async runAiAnalysis(workspaceId) {
    if (isMock) {
      return mockApi.runAiAnalysis(workspaceId);
    }
    const response = await apiClient.post(`/api/v1/workspaces/${workspaceId}/insights/analyze`);
    return response.data;
  },

  async getWorkspaces() {
    if (isMock) {
      return mockApi.getWorkspaces();
    }
    const response = await apiClient.get('/api/v1/workspaces');
    return response.data;
  },

  async getNotifications() {
    if (isMock) {
      return mockApi.getNotifications();
    }
    const response = await apiClient.get('/api/v1/notifications');
    return response.data;
  },

  async searchWorkspace(query) {
    if (isMock) {
      return mockApi.searchWorkspace(query);
    }
    const response = await apiClient.get('/api/v1/search', { params: { q: query } });
    return response.data;
  }
};

export default dashboardService;

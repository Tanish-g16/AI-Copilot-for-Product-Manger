import apiClient from './apiClient.js';
import { mockStorage } from '../mocks/mockStorage.js';

const isMock =
  typeof import.meta === 'undefined' ||
  import.meta.env?.VITE_USE_MOCK_API !== 'false';
const delay = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

export const analyticsService = {
  async fetchAnalytics(workspaceId = 'ws_001', dateRange = 'last_30_days') {
    if (isMock) {
      await delay(200);
      return mockStorage.getAnalytics(workspaceId, dateRange);
    }

    const response = await apiClient.get(
      `/api/v1/workspaces/${workspaceId}/analytics/dashboard`,
      { params: { date_range: dateRange } }
    );
    return response.data;
  },
};

export default analyticsService;

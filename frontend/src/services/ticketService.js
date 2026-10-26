import apiClient from './apiClient.js';
import { mockStorage } from '../mocks/mockStorage.js';

const isMock =
  typeof import.meta === 'undefined' ||
  import.meta.env?.VITE_USE_MOCK_API !== 'false';
const delay = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));

export const ticketService = {
  async fetchTickets(workspaceId = 'ws_001', params = {}) {
    if (isMock) {
      await delay(180);
      let list = mockStorage.getTickets(workspaceId);

      // Search filtering
      if (params.search) {
        const q = params.search.toLowerCase();
        list = list.filter(
          (t) =>
            t.title?.toLowerCase().includes(q) ||
            t.id?.toLowerCase().includes(q) ||
            t.customer?.toLowerCase().includes(q) ||
            t.company?.toLowerCase().includes(q)
        );
      }

      // Status filter
      if (params.status && params.status !== 'all') {
        list = list.filter((t) => t.status === params.status);
      }

      // Severity filter
      if (params.severity && params.severity !== 'all') {
        list = list.filter((t) => t.severity === params.severity);
      }

      // Category filter
      if (params.category && params.category !== 'all') {
        list = list.filter((t) => t.category === params.category);
      }

      // Assignee filter
      if (params.assignee && params.assignee !== 'all') {
        list = list.filter((t) => t.assignee === params.assignee);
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

    const response = await apiClient.get(`/api/v1/workspaces/${workspaceId}/tickets`, {
      params,
    });
    return response.data;
  },

  async getTicketStats(workspaceId = 'ws_001') {
    if (isMock) {
      await delay(120);
      const list = mockStorage.getTickets(workspaceId);
      const total = list.length;
      const open = list.filter((t) => t.status === 'open').length;
      const inProgress = list.filter((t) => t.status === 'in_progress').length;
      const critical = list.filter((t) => t.severity === 'critical').length;
      const high = list.filter((t) => t.severity === 'high').length;
      const resolved = list.filter((t) => t.status === 'resolved').length;

      return {
        total,
        open,
        inProgress,
        critical,
        high,
        urgentCount: critical + high,
        resolved,
        avgResponseTime: '2.4 hrs',
        resolvedThisWeek: 14,
      };
    }

    const response = await apiClient.get(`/api/v1/workspaces/${workspaceId}/tickets/stats`);
    return response.data;
  },

  async createTicket(workspaceId = 'ws_001', data) {
    if (isMock) {
      await delay(250);
      const list = mockStorage.getTickets(workspaceId);
      const nextNum = 1040 + list.length + 1;
      const newTicket = {
        ...data,
        id: `TCK-${nextNum}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        slaDue: '24 hours remaining',
      };
      const updated = [newTicket, ...list];
      mockStorage.saveTickets(workspaceId, updated);
      return newTicket;
    }

    const response = await apiClient.post(`/api/v1/workspaces/${workspaceId}/tickets`, data);
    return response.data;
  },

  async updateTicket(workspaceId = 'ws_001', ticketId, data) {
    if (isMock) {
      await delay(200);
      const list = mockStorage.getTickets(workspaceId);
      const index = list.findIndex((t) => t.id === ticketId);
      if (index === -1) throw new Error('Ticket not found');
      const updatedItem = { ...list[index], ...data, updatedAt: new Date().toISOString() };
      list[index] = updatedItem;
      mockStorage.saveTickets(workspaceId, list);
      return updatedItem;
    }

    const response = await apiClient.put(
      `/api/v1/workspaces/${workspaceId}/tickets/${ticketId}`,
      data
    );
    return response.data;
  },

  async deleteTicket(workspaceId = 'ws_001', ticketId) {
    if (isMock) {
      await delay(180);
      const list = mockStorage.getTickets(workspaceId);
      const updated = list.filter((t) => t.id !== ticketId);
      mockStorage.saveTickets(workspaceId, updated);
      return { success: true };
    }

    const response = await apiClient.delete(
      `/api/v1/workspaces/${workspaceId}/tickets/${ticketId}`
    );
    return response.data;
  },
};

export default ticketService;

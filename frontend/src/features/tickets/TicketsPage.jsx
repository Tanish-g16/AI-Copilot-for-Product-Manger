import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import ticketService from '../../services/ticketService';
import { TicketKpis } from './components/TicketKpis';
import { TicketTable } from './components/TicketTable';
import { TicketDetailDrawer } from './components/TicketDetailDrawer';
import { TicketModal } from './components/TicketModal';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import {
  Plus,
  Filter,
  RotateCcw,
  LifeBuoy,
  Download,
  AlertCircle,
} from 'lucide-react';
import { toast } from 'sonner';

export function TicketsPage() {
  const { workspaceId: routeWsId } = useParams();
  const { currentWorkspace } = useWorkspace();
  const activeWsId = currentWorkspace?.id || routeWsId || 'ws_001';

  // Data states
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 8, total: 0, totalPages: 1 });
  const [stats, setStats] = useState(null);

  // Filters state
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [severity, setSeverity] = useState('all');
  const [category, setCategory] = useState('all');
  const [assignee, setAssignee] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Modal & Drawer states
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Load tickets and stats
  const loadTickets = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const [result, statsData] = await Promise.all([
        ticketService.fetchTickets(activeWsId, {
          search,
          status,
          severity,
          category,
          assignee,
          sortBy,
          sortOrder,
          page,
          pageSize: 8,
        }),
        ticketService.getTicketStats(activeWsId),
      ]);
      setItems(result.items);
      setPagination(result.pagination);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to load tickets:', err);
      toast.error('Failed to load support tickets');
    } finally {
      setLoading(false);
    }
  }, [activeWsId, search, status, severity, category, assignee, sortBy, sortOrder]);

  useEffect(() => {
    loadTickets(1);
  }, [loadTickets]);

  // Actions
  const handlePageChange = (newPage) => {
    loadTickets(newPage);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleResetFilters = () => {
    setSearch('');
    setStatus('all');
    setSeverity('all');
    setCategory('all');
    setAssignee('all');
    setSortBy('createdAt');
    setSortOrder('desc');
  };

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingItem) {
        await ticketService.updateTicket(activeWsId, editingItem.id, formData);
        toast.success(`Updated ticket ${editingItem.id}`);
      } else {
        await ticketService.createTicket(activeWsId, formData);
        toast.success('Support ticket created successfully');
      }
      setIsModalOpen(false);
      setEditingItem(null);
      loadTickets(pagination.page);
    } catch (err) {
      toast.error(err.message || 'Operation failed');
    }
  };

  const handleDelete = async (ticketId) => {
    try {
      await ticketService.deleteTicket(activeWsId, ticketId);
      toast.success(`Ticket ${ticketId} deleted`);
      loadTickets(pagination.page);
    } catch (err) {
      toast.error('Failed to delete ticket');
    }
  };

  const handleStatusChange = async (ticketId, newStatus) => {
    try {
      await ticketService.updateTicket(activeWsId, ticketId, { status: newStatus });
      toast.success(`Ticket status updated to ${newStatus}`);
      loadTickets(pagination.page);
      if (selectedTicket && selectedTicket.id === ticketId) {
        setSelectedTicket((prev) => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      toast.error('Failed to update ticket status');
    }
  };

  const handleExportCsv = () => {
    if (!items.length) {
      toast.info('No tickets to export');
      return;
    }
    const headers = ['ID', 'Title', 'Customer', 'Email', 'Company', 'Category', 'Severity', 'Status', 'Assignee', 'CreatedAt'];
    const rows = items.map((t) => [
      t.id,
      `"${(t.title || '').replace(/"/g, '""')}"`,
      `"${(t.customer || '').replace(/"/g, '""')}"`,
      t.customerEmail || '',
      `"${(t.company || '').replace(/"/g, '""')}"`,
      t.category,
      t.severity,
      t.status,
      t.assignee,
      t.createdAt,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `support_tickets_${activeWsId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Exported current ticket view to CSV');
  };

  const activeFiltersCount = [
    status !== 'all',
    severity !== 'all',
    category !== 'all',
    assignee !== 'all',
    search.trim() !== '',
  ].filter(Boolean).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto min-w-0">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-text-main sm:text-2xl">
              Support Ticket Management
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-brand/10 text-brand border border-brand/20">
              Module 2 · Active
            </span>
          </div>
          <p className="mt-1 text-xs text-text-muted">
            Track customer technical incidents, triage SLA severity, and bridge customer bug reports to Jira backlog.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="text-xs"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Export CSV
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            className="text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Log Ticket
          </Button>
        </div>
      </div>

      {/* KPI Overview Grid */}
      <TicketKpis stats={stats} loading={loading} />

      {/* Search and Filters Toolbar */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-surface border border-border-base shadow-xs space-y-3 min-w-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-2.5 min-w-0">
          <div className="sm:col-span-2 md:col-span-4 min-w-0">
            <SearchInput
              placeholder="Search by title, ID, customer or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              className="w-full text-xs"
            />
          </div>

          <div className="md:col-span-2 min-w-0">
            <Select
              size="sm"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'open', label: 'Open' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'waiting', label: 'Waiting on User' },
                { value: 'resolved', label: 'Resolved' },
              ]}
            />
          </div>

          <div className="md:col-span-2 min-w-0">
            <Select
              size="sm"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              options={[
                { value: 'all', label: 'All Severities' },
                { value: 'critical', label: 'Critical (P0)' },
                { value: 'high', label: 'High (P1)' },
                { value: 'medium', label: 'Medium (P2)' },
                { value: 'low', label: 'Low (P3)' },
              ]}
            />
          </div>

          <div className="md:col-span-2 min-w-0">
            <Select
              size="sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              options={[
                { value: 'all', label: 'All Categories' },
                { value: 'payments', label: 'Payments' },
                { value: 'performance', label: 'Performance' },
                { value: 'auth_security', label: 'Auth & Security' },
                { value: 'integrations', label: 'Integrations' },
                { value: 'notifications', label: 'Notifications' },
                { value: 'general', label: 'General' },
              ]}
            />
          </div>

          <div className="md:col-span-2 min-w-0">
            <Select
              size="sm"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
              options={[
                { value: 'all', label: 'All Assignees' },
                { value: 'Alex Morgan', label: 'Alex Morgan' },
                { value: 'Sarah Chen', label: 'Sarah Chen' },
                { value: 'Marcus Vance', label: 'Marcus Vance' },
                { value: 'Elena Rostova', label: 'Elena Rostova' },
                { value: 'Devin Taylor', label: 'Devin Taylor' },
              ]}
            />
          </div>
        </div>

        {/* Reset filters bar */}
        {activeFiltersCount > 0 && (
          <div className="flex items-center justify-between pt-2 border-t border-border-base/60 text-xs">
            <span className="text-text-muted">
              {activeFiltersCount} active {activeFiltersCount === 1 ? 'filter' : 'filters'} applied
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="flex items-center gap-1 text-brand hover:text-brand-hover cursor-pointer font-medium"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset all filters</span>
            </button>
          </div>
        )}
      </div>

      {/* Ticket Management Table */}
      <TicketTable
        items={items}
        pagination={pagination}
        onPageChange={handlePageChange}
        onViewDetails={(ticket) => {
          setSelectedTicket(ticket);
          setIsDetailOpen(true);
        }}
        onEdit={(ticket) => {
          setEditingItem(ticket);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSort={handleSort}
      />

      {/* Ticket Detail Drawer */}
      <TicketDetailDrawer
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedTicket(null);
        }}
        ticket={selectedTicket}
        onEdit={(ticket) => {
          setEditingItem(ticket);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />

      {/* Ticket Create / Edit Modal */}
      <TicketModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleCreateOrUpdate}
        ticket={editingItem}
      />
    </div>
  );
}

export default TicketsPage;

import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useWorkspace } from '../../hooks/useWorkspace';
import feedbackService from '../../services/feedbackService';
import FeedbackKpis from './components/FeedbackKpis';
import FeedbackTable from './components/FeedbackTable';
import FeedbackDetailDrawer from './components/FeedbackDetailDrawer';
import FeedbackModal from './components/FeedbackModal';
import CsvImportModal from './components/CsvImportModal';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Badge } from '../../components/ui/Badge';
import { Skeleton } from '../../components/ui/Skeleton';
import {
  Upload,
  Plus,
  Filter,
  RotateCcw,
} from 'lucide-react';
import { toast } from 'sonner';

export function FeedbackPage() {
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
  const [source, setSource] = useState('all');
  const [sentiment, setSentiment] = useState('all');
  const [category, setCategory] = useState('all');
  const [priority, setPriority] = useState('all');
  const [status, setStatus] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Modal & Drawer states
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Load feedback list and stats
  const loadFeedback = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const [result, statsData] = await Promise.all([
        feedbackService.fetchFeedback(activeWsId, {
          search,
          source,
          sentiment,
          category,
          priority,
          status,
          sortBy,
          sortOrder,
          page,
          pageSize: 8,
        }),
        feedbackService.getFeedbackStats(activeWsId),
      ]);
      setItems(result.items);
      setPagination(result.pagination);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to load feedback:', err);
      toast.error('Failed to load customer feedback');
    } finally {
      setLoading(false);
    }
  }, [activeWsId, search, source, sentiment, category, priority, status, sortBy, sortOrder]);

  useEffect(() => {
    loadFeedback(1);
  }, [loadFeedback]);

  // Actions
  const handlePageChange = (newPage) => {
    loadFeedback(newPage);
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
    setSource('all');
    setSentiment('all');
    setCategory('all');
    setPriority('all');
    setStatus('all');
  };

  const handleCreateOrUpdate = async (formData) => {
    if (editingItem) {
      await feedbackService.updateFeedback(activeWsId, editingItem.id, formData);
    } else {
      await feedbackService.createFeedback(activeWsId, formData);
    }
    loadFeedback(pagination.page);
  };

  const handleDelete = async (feedbackId) => {
    if (confirm('Are you sure you want to delete this customer feedback record?')) {
      try {
        await feedbackService.deleteFeedback(activeWsId, feedbackId);
        toast.success('Feedback record deleted');
        loadFeedback(pagination.page);
      } catch (err) {
        toast.error('Failed to delete feedback');
      }
    }
  };

  const handleResolve = async (feedbackId) => {
    try {
      await feedbackService.updateFeedback(activeWsId, feedbackId, { status: 'resolved' });
      toast.success('Feedback marked as resolved');
      loadFeedback(pagination.page);
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  const handleImportBatch = async (records) => {
    await feedbackService.importFeedbackBatch(activeWsId, records);
    loadFeedback(1);
  };

  const activeFiltersCount = [
    source !== 'all',
    sentiment !== 'all',
    category !== 'all',
    priority !== 'all',
    status !== 'all',
    search.trim() !== '',
  ].filter(Boolean).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-150 min-w-0">
      {/* Header Banner */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-2 border-b border-border-base/50 min-w-0">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-text-main tracking-tight">
              Customer Feedback Hub
            </h1>
            <Badge variant="primary" size="xs">
              {currentWorkspace?.name || 'Workspace'}
            </Badge>
            <Badge variant="outline" size="xs" className="text-text-muted">
              Live Mock Storage
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
            Ingest, search, triage, and organize raw customer sentiment across support channels.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsImportOpen(true)}
            leftIcon={<Upload className="w-3.5 h-3.5 text-text-muted" />}
          >
            Import CSV
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            Record Feedback
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <FeedbackKpis stats={stats} />

      {/* Filters Toolbar */}
      <div className="p-3.5 sm:p-4 rounded-xl bg-surface border border-border-base shadow-xs space-y-3 min-w-0">
        {/* Top Row: Search Input + Active Filters count + Reset + Mobile Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 min-w-0">
          <div className="flex-1 max-w-md min-w-0">
            <SearchInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onClear={() => setSearch('')}
              placeholder="Search by customer, company, keyword, or ID..."
              className="w-full text-xs"
            />
          </div>

          <div className="flex items-center gap-2 justify-between sm:justify-end shrink-0">
            {/* Mobile collapsible filter toggle */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="sm:hidden text-xs"
              leftIcon={<Filter className="w-3.5 h-3.5 text-text-muted" />}
            >
              {showMobileFilters ? 'Hide Filters' : 'Filter Options'}
              {activeFiltersCount > 0 && ` (${activeFiltersCount})`}
            </Button>

            {activeFiltersCount > 0 && (
              <span className="text-[11px] font-medium text-brand bg-brand/10 px-2 py-1 rounded-md border border-brand/20">
                {activeFiltersCount} active {activeFiltersCount === 1 ? 'filter' : 'filters'}
              </span>
            )}

            {activeFiltersCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
                className="text-xs text-text-muted hover:text-text-main h-8 px-2"
                leftIcon={<RotateCcw className="w-3 h-3" />}
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Filters Grid: 5 columns on Desktop, 3 on Tablet, 2 on Mobile */}
        <div
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 min-w-0 pt-2 border-t border-border-base/50 ${
            !showMobileFilters ? 'hidden sm:grid' : ''
          }`}
        >
          <Select
            size="sm"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            options={[
              { value: 'all', label: 'All Sources' },
              { value: 'zendesk', label: 'Zendesk' },
              { value: 'intercom', label: 'Intercom' },
              { value: 'app_store', label: 'App Store' },
              { value: 'g2', label: 'G2 Crowd' },
              { value: 'csv', label: 'CSV File' },
            ]}
          />

          <Select
            size="sm"
            value={sentiment}
            onChange={(e) => setSentiment(e.target.value)}
            options={[
              { value: 'all', label: 'All Sentiment' },
              { value: 'positive', label: 'Positive' },
              { value: 'neutral', label: 'Neutral' },
              { value: 'negative', label: 'Negative' },
            ]}
          />

          <Select
            size="sm"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'payments', label: 'Payments' },
              { value: 'performance', label: 'Performance' },
              { value: 'data_export', label: 'Data Export' },
              { value: 'notifications', label: 'Notifications' },
              { value: 'ui_ux', label: 'UI / UX' },
              { value: 'auth_security', label: 'Auth / Security' },
              { value: 'integrations', label: 'Integrations' },
            ]}
          />

          <Select
            size="sm"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            options={[
              { value: 'all', label: 'All Priorities' },
              { value: 'critical', label: 'Critical' },
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' },
            ]}
          />

          <Select
            size="sm"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'open', label: 'Open' },
              { value: 'in_review', label: 'In Review' },
              { value: 'resolved', label: 'Resolved' },
            ]}
          />
        </div>
      </div>

      {/* Main Feedback Table */}
      {loading ? (
        <div className="space-y-3">
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
        </div>
      ) : (
        <FeedbackTable
          items={items}
          pagination={pagination}
          onPageChange={handlePageChange}
          onViewDetails={(item) => {
            setSelectedFeedback(item);
            setIsDetailOpen(true);
          }}
          onEdit={(item) => {
            setEditingItem(item);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
      )}

      {/* Detail Slide-over Drawer */}
      <FeedbackDetailDrawer
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        feedback={selectedFeedback}
        onEdit={(item) => {
          setEditingItem(item);
          setIsModalOpen(true);
        }}
        onDelete={handleDelete}
        onResolve={handleResolve}
      />

      {/* Create / Edit Modal */}
      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        feedback={editingItem}
      />

      {/* CSV Import Modal */}
      <CsvImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImportSuccess={handleImportBatch}
      />
    </div>
  );
}

export default FeedbackPage;

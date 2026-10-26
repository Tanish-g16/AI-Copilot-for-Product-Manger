import React from 'react';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import {
  Eye,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  LifeBuoy,
  Sparkles,
} from 'lucide-react';

export function FeedbackTable({
  items = [],
  pagination,
  onPageChange,
  onViewDetails,
  onEdit,
  onDelete,
  sortBy,
  sortOrder,
  onSort,
}) {
  const getSourceBadge = (source) => {
    switch (source) {
      case 'zendesk':
        return <Badge variant="primary" size="xs">Zendesk</Badge>;
      case 'intercom':
        return <Badge variant="info" size="xs">Intercom</Badge>;
      case 'app_store':
        return <Badge variant="default" size="xs">App Store</Badge>;
      case 'g2':
        return <Badge variant="warning" size="xs">G2 Crowd</Badge>;
      case 'csv':
        return <Badge variant="outline" size="xs">CSV Import</Badge>;
      default:
        return <Badge variant="default" size="xs">{source}</Badge>;
    }
  };

  const getSentimentBadge = (sentiment) => {
    switch (sentiment) {
      case 'positive':
        return <Badge variant="success" size="xs" hasDot>Positive</Badge>;
      case 'negative':
        return <Badge variant="error" size="xs" hasDot pulseDot>Negative</Badge>;
      default:
        return <Badge variant="default" size="xs">Neutral</Badge>;
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return <Badge variant="error" size="xs">High</Badge>;
      case 'medium':
        return <Badge variant="warning" size="xs">Medium</Badge>;
      default:
        return <Badge variant="default" size="xs">Low</Badge>;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'open':
        return <Badge variant="warning" size="xs">Open</Badge>;
      case 'in_review':
        return <Badge variant="primary" size="xs">In Review</Badge>;
      case 'resolved':
        return <Badge variant="success" size="xs">Resolved</Badge>;
      default:
        return <Badge variant="default" size="xs">{status}</Badge>;
    }
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return '';
    const date = new Date(isoStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-surface rounded-xl border border-border-base shadow-xs overflow-hidden flex flex-col min-w-0">
      {/* Table Container */}
      <div className="overflow-x-auto min-w-0">
        <table className="w-full min-w-[840px] text-left text-xs border-collapse">
          <thead>
            <tr className="bg-surface-elevated/70 border-b border-border-base/80 text-text-muted font-medium">
              <th className="py-3 px-4 whitespace-nowrap">ID / Customer</th>
              <th className="py-3 px-4 min-w-[280px]">Feedback Content</th>
              <th className="py-3 px-4 whitespace-nowrap">Source</th>
              <th className="py-3 px-4 whitespace-nowrap">Category</th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('sentiment')}
                  className="flex items-center gap-1 hover:text-text-main cursor-pointer"
                >
                  <span>Sentiment</span>
                  <ArrowUpDown className="w-3 h-3 text-text-faint" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Priority</th>
              <th className="py-3 px-4 whitespace-nowrap">Status</th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('createdAt')}
                  className="flex items-center gap-1 hover:text-text-main cursor-pointer"
                >
                  <span>Date</span>
                  <ArrowUpDown className="w-3 h-3 text-text-faint" />
                </button>
              </th>
              <th className="py-3 px-4 text-right whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base/60">
            {items.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center text-text-muted">
                  <div className="max-w-xs mx-auto space-y-2">
                    <LifeBuoy className="w-8 h-8 text-text-faint mx-auto" />
                    <p className="font-semibold text-text-main">No feedback items match filters</p>
                    <p className="text-xs text-text-muted">
                      Try resetting your search query or adjusting your source and sentiment filters.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-surface-elevated/40 transition-colors group cursor-pointer"
                  onClick={() => onViewDetails(item)}
                >
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-semibold text-text-main flex items-center gap-1.5">
                        <span className="font-mono text-[11px] text-text-muted">{item.id}</span>
                        <span>{item.customerName}</span>
                      </span>
                      <span className="text-[11px] text-text-muted truncate max-w-[160px]">
                        {item.company}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4">
                    <p className="line-clamp-2 text-text-main leading-relaxed font-normal">
                      "{item.content}"
                    </p>
                    {item.associatedTheme && (
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] text-brand font-medium">
                        <Sparkles className="w-3 h-3 shrink-0" />
                        <span>Theme: {item.associatedTheme}</span>
                      </span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getSourceBadge(item.source)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap capitalize text-text-muted">
                    {item.category?.replace('_', ' ')}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getSentimentBadge(item.sentiment)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getPriorityBadge(item.priority)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(item.status)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap text-text-muted text-[11px]">
                    {formatDate(item.createdAt)}
                  </td>

                  <td
                    className="py-3.5 px-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onViewDetails(item)}
                        className="p-1.5 text-text-muted hover:text-text-main rounded-md hover:bg-surface-elevated transition-colors cursor-pointer"
                        title="Inspect full details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="p-1.5 text-text-muted hover:text-brand rounded-md hover:bg-surface-elevated transition-colors cursor-pointer"
                        title="Edit feedback"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-text-muted hover:text-rose-600 rounded-md hover:bg-surface-elevated transition-colors cursor-pointer"
                        title="Delete feedback"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {pagination && (
        <div className="px-4 py-3 bg-surface border-t border-border-base/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <div className="flex items-center gap-1.5">
            <span>Showing</span>
            <span className="font-semibold text-text-main font-mono">
              {Math.min(
                (pagination.page - 1) * pagination.pageSize + 1,
                pagination.total
              )}
            </span>
            <span>to</span>
            <span className="font-semibold text-text-main font-mono">
              {Math.min(pagination.page * pagination.pageSize, pagination.total)}
            </span>
            <span>of</span>
            <span className="font-semibold text-text-main font-mono">{pagination.total}</span>
            <span>records</span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="xs"
              disabled={pagination.page <= 1}
              onClick={() => onPageChange(pagination.page - 1)}
              leftIcon={<ChevronLeft className="w-3 h-3" />}
            >
              Previous
            </Button>

            <span className="text-xs font-medium text-text-main px-2">
              Page {pagination.page} of {pagination.totalPages}
            </span>

            <Button
              variant="outline"
              size="xs"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => onPageChange(pagination.page + 1)}
              rightIcon={<ChevronRight className="w-3 h-3" />}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FeedbackTable;

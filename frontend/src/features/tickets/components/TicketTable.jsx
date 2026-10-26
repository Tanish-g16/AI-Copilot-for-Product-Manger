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
  User,
  AlertCircle,
} from 'lucide-react';

export function TicketTable({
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
  const getSeverityBadge = (sev) => {
    switch (sev) {
      case 'critical':
        return <Badge variant="error" size="xs" hasDot pulseDot>Critical</Badge>;
      case 'high':
        return <Badge variant="warning" size="xs" hasDot>High</Badge>;
      case 'medium':
        return <Badge variant="info" size="xs">Medium</Badge>;
      default:
        return <Badge variant="default" size="xs">Low</Badge>;
    }
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case 'open':
        return <Badge variant="warning" size="xs">Open</Badge>;
      case 'in_progress':
        return <Badge variant="primary" size="xs">In Progress</Badge>;
      case 'waiting':
        return <Badge variant="default" size="xs">Waiting on User</Badge>;
      case 'resolved':
        return <Badge variant="success" size="xs">Resolved</Badge>;
      default:
        return <Badge variant="default" size="xs">{st}</Badge>;
    }
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return '';
    return new Date(isoStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-surface rounded-xl border border-border-base shadow-xs overflow-hidden flex flex-col min-w-0">
      <div className="overflow-x-auto min-w-0">
        <table className="w-full min-w-[840px] text-left text-xs border-collapse">
          <thead>
            <tr className="bg-surface-elevated/70 border-b border-border-base/80 text-text-muted font-medium">
              <th className="py-3 px-4 whitespace-nowrap">Ticket ID / Title</th>
              <th className="py-3 px-4 whitespace-nowrap">Customer</th>
              <th className="py-3 px-4 whitespace-nowrap">Category</th>
              <th className="py-3 px-4 whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onSort('severity')}
                  className="flex items-center gap-1 hover:text-text-main cursor-pointer"
                >
                  <span>Severity</span>
                  <ArrowUpDown className="w-3 h-3 text-text-faint" />
                </button>
              </th>
              <th className="py-3 px-4 whitespace-nowrap">Status</th>
              <th className="py-3 px-4 whitespace-nowrap">Assignee</th>
              <th className="py-3 px-4 whitespace-nowrap">SLA Status</th>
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
                    <p className="font-semibold text-text-main">No support tickets found</p>
                    <p className="text-xs text-text-muted">
                      Try adjusting your status or severity filter, or create a new support ticket.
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
                  <td className="py-3.5 px-4 min-w-[260px] max-w-[360px]" title={item.title}>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-brand">
                          {item.id}
                        </span>
                        <span className="text-[10px] font-bold text-text-muted px-1.5 py-0.5 rounded bg-surface-elevated border border-border-base">
                          {item.priority}
                        </span>
                      </div>
                      <span
                        className="font-medium text-text-main line-clamp-1 mt-0.5 group-hover:text-brand transition-colors cursor-pointer"
                        title={item.title}
                      >
                        {item.title}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="font-semibold text-text-main">{item.customer}</span>
                      <span className="text-[11px] text-text-muted truncate max-w-[140px]">
                        {item.company}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap capitalize text-text-muted">
                    {item.category?.replace('_', ' ')}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getSeverityBadge(item.severity)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(item.status)}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded-full bg-surface-elevated text-text-muted flex items-center justify-center text-[10px] font-bold border border-border-base">
                        {item.assignee ? item.assignee.charAt(0) : '?'}
                      </div>
                      <span className="text-text-main text-xs">{item.assignee || 'Unassigned'}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap text-text-muted text-[11px]">
                    <span className="font-mono text-text-main">{item.slaDue}</span>
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap text-text-muted text-[11px]">
                    {formatDate(item.createdAt)}
                  </td>

                  <td
                    className="py-3.5 px-4 text-right whitespace-nowrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onViewDetails(item)}
                        className="p-1.5 text-text-muted hover:text-text-main bg-surface-elevated/40 hover:bg-surface-elevated border border-border-base/60 hover:border-border-base rounded-md transition-colors cursor-pointer shadow-xs"
                        title={`View details for ${item.id}`}
                        aria-label={`View details for ${item.id}`}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        className="p-1.5 text-text-muted hover:text-brand bg-surface-elevated/40 hover:bg-surface-elevated border border-border-base/60 hover:border-border-base rounded-md transition-colors cursor-pointer shadow-xs"
                        title={`Edit ${item.id}`}
                        aria-label={`Edit ${item.id}`}
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-text-muted hover:text-rose-600 bg-surface-elevated/40 hover:bg-rose-500/10 border border-border-base/60 hover:border-rose-500/30 rounded-md transition-colors cursor-pointer shadow-xs"
                        title={`Delete ${item.id}`}
                        aria-label={`Delete ${item.id}`}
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
            <span>tickets</span>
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

export default TicketTable;

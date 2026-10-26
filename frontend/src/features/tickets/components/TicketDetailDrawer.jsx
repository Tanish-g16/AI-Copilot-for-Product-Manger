import React from 'react';
import { Drawer } from '../../../components/ui/Drawer';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import {
  LifeBuoy,
  Building,
  Mail,
  Calendar,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  Edit2,
  Trash2,
  Link as LinkIcon,
  Layers,
} from 'lucide-react';

export function TicketDetailDrawer({
  isOpen,
  onClose,
  ticket,
  onEdit,
  onDelete,
  onStatusChange,
  onAssigneeChange,
}) {
  if (!ticket) return null;

  const getSeverityBadge = (sev) => {
    switch (sev) {
      case 'critical':
        return <Badge variant="error" size="xs" hasDot pulseDot>Critical Severity</Badge>;
      case 'high':
        return <Badge variant="warning" size="xs" hasDot>High Severity</Badge>;
      case 'medium':
        return <Badge variant="info" size="xs">Medium Severity</Badge>;
      default:
        return <Badge variant="default" size="xs">Low Severity</Badge>;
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

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`${ticket.id} · Details`}
      description="Inspect customer technical issue, SLA clock, and assigned engineer."
      width="max-w-md sm:max-w-lg"
    >
      <div className="space-y-6">
        {/* Ticket Header & Status Badges */}
        <div className="p-4 rounded-xl bg-surface-elevated/80 border border-border-base space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {getSeverityBadge(ticket.severity)}
            {getStatusBadge(ticket.status)}
            <Badge variant="outline" size="xs" className="font-mono">
              {ticket.priority || 'P2'}
            </Badge>
          </div>
          <h3 className="text-base font-semibold text-text-main leading-snug">
            {ticket.title}
          </h3>
          {ticket.slaDue && (
            <div className="flex items-center gap-2 text-xs text-amber-500 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1.5 rounded-lg border border-amber-500/20 font-medium">
              <Clock className="w-3.5 h-3.5" />
              <span>SLA Target: {ticket.slaDue}</span>
            </div>
          )}
        </div>

        {/* Technical Description */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Issue Description & Telemetry
          </h4>
          <div className="p-3.5 bg-surface rounded-xl border border-border-base/80 text-xs text-text-main leading-relaxed font-sans">
            {ticket.description || 'No detailed description provided.'}
          </div>
        </div>

        {/* Customer Context */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Reported By
          </h4>
          <div className="p-3.5 bg-surface rounded-xl border border-border-base/80 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-text-main text-sm">{ticket.customer}</span>
              <Badge variant="primary" size="xs">
                {ticket.company}
              </Badge>
            </div>
            {ticket.customerEmail && (
              <div className="flex items-center gap-2 text-text-muted">
                <Mail className="w-3.5 h-3.5 text-text-faint" />
                <span>{ticket.customerEmail}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-text-muted">
              <Calendar className="w-3.5 h-3.5 text-text-faint" />
              <span>Created: {new Date(ticket.createdAt).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Assignment & Category */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Assignment & Triage
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block mb-1">Assigned Engineer</span>
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-full bg-brand/20 text-brand flex items-center justify-center text-[10px] font-bold">
                  {ticket.assignee ? ticket.assignee[0] : 'U'}
                </div>
                <span className="font-semibold text-text-main text-xs">
                  {ticket.assignee || 'Unassigned'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block mb-1">Category</span>
              <span className="font-semibold text-text-main capitalize text-xs">
                {ticket.category?.replace('_', ' ') || 'General'}
              </span>
            </div>
          </div>
        </div>

        {/* Linked Feedback Item if present */}
        {ticket.linkedFeedbackId && (
          <div className="p-3.5 rounded-xl bg-brand/5 border border-brand/20 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 text-brand font-semibold text-[11px]">
              <LinkIcon className="w-3.5 h-3.5" />
              <span>Correlated Feedback Reference</span>
            </div>
            <p className="text-text-muted text-[11px]">
              This ticket was initiated from customer feedback log{' '}
              <span className="font-mono text-text-main font-semibold">
                {ticket.linkedFeedbackId}
              </span>
              . AI Copilot links root-cause clustering to this record.
            </p>
          </div>
        )}

        {/* Quick Status Change */}
        <div className="pt-2 border-t border-border-base space-y-3">
          <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block">
            Update Ticket Status
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={ticket.status === 'in_progress' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => onStatusChange && onStatusChange(ticket.id, 'in_progress')}
              className="text-xs justify-center"
            >
              Mark In Progress
            </Button>
            <Button
              variant={ticket.status === 'resolved' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => onStatusChange && onStatusChange(ticket.id, 'resolved')}
              className="text-xs justify-center text-emerald-600 dark:text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/10"
            >
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Resolve Ticket
            </Button>
          </div>
        </div>

        {/* Actions Toolbar */}
        <div className="flex items-center justify-between pt-4 border-t border-border-base">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (window.confirm(`Are you sure you want to delete ${ticket.id}?`)) {
                onDelete(ticket.id);
                onClose();
              }
            }}
            className="text-red-500 hover:text-red-600 hover:bg-red-500/10 text-xs"
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" />
            Delete Ticket
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onEdit(ticket);
              onClose();
            }}
            className="text-xs"
          >
            <Edit2 className="w-3.5 h-3.5 mr-1.5" />
            Edit Ticket
          </Button>
        </div>
      </div>
    </Drawer>
  );
}

import React from 'react';
import { Drawer } from '../../../components/ui/Drawer';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import {
  MessageSquareQuote,
  Building,
  Mail,
  Calendar,
  Sparkles,
  Layers,
  CheckCircle2,
  Ticket,
  Edit2,
  Trash2,
} from 'lucide-react';

export function FeedbackDetailDrawer({
  isOpen,
  onClose,
  feedback,
  onEdit,
  onDelete,
  onResolve,
}) {
  if (!feedback) return null;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={`Feedback Details · ${feedback.id}`}
      description="Inspect customer verbatim feedback and linked product strategy items."
      width="max-w-md sm:max-w-lg"
    >
      <div className="space-y-6">
        {/* Verbatim quote block */}
        <div className="p-4 rounded-xl bg-surface-elevated/80 border border-border-base space-y-2">
          <div className="flex items-center justify-between text-xs text-text-muted">
            <span className="font-semibold uppercase tracking-wider text-[10px]">
              Customer Verbatim Statement
            </span>
            <Badge
              variant={
                feedback.sentiment === 'positive'
                  ? 'success'
                  : feedback.sentiment === 'negative'
                  ? 'error'
                  : 'default'
              }
              size="xs"
              hasDot
            >
              {feedback.sentiment?.toUpperCase()}
            </Badge>
          </div>
          <p className="text-sm text-text-main leading-relaxed italic">
            "{feedback.content}"
          </p>
        </div>

        {/* Customer Information */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Customer Context
          </h4>
          <div className="p-3.5 bg-surface rounded-xl border border-border-base/80 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-text-main text-sm">{feedback.customerName}</span>
              <Badge variant="primary" size="xs">
                {feedback.company}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <Mail className="w-3.5 h-3.5 text-text-faint" />
              <span>{feedback.customerEmail}</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <Calendar className="w-3.5 h-3.5 text-text-faint" />
              <span>Ingested: {new Date(feedback.createdAt).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Classification & Metadata */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Metadata & Classification
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block">Channel Source</span>
              <span className="font-semibold text-text-main uppercase text-[11px]">
                {feedback.source}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block">Category</span>
              <span className="font-semibold text-text-main capitalize text-[11px]">
                {feedback.category?.replace('_', ' ')}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block">Triage Priority</span>
              <span className="font-semibold text-text-main capitalize text-[11px]">
                {feedback.priority}
              </span>
            </div>

            <div className="p-3 rounded-lg bg-surface-elevated/40 border border-border-base/70">
              <span className="text-text-muted text-[10px] block">Status</span>
              <span className="font-semibold text-text-main capitalize text-[11px]">
                {feedback.status?.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* AI & Product Strategy Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Connected Product Strategy
          </h4>
          <div className="p-4 rounded-xl bg-brand-subtle/30 border border-brand/20 space-y-3 text-xs">
            <div>
              <div className="flex items-center gap-1.5 text-brand font-semibold text-xs">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>Extracted Theme</span>
              </div>
              <p className="text-text-main font-medium mt-0.5">
                {feedback.associatedTheme || 'Pending next clustering batch'}
              </p>
            </div>

            {feedback.relatedFeature && (
              <div className="pt-2 border-t border-brand/15">
                <div className="flex items-center gap-1.5 text-text-muted text-xs">
                  <Layers className="w-3.5 h-3.5 text-brand shrink-0" />
                  <span>Linked Feature Candidate</span>
                </div>
                <p className="text-text-main font-semibold mt-0.5">
                  {feedback.relatedFeature}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Drawer Actions */}
        <div className="pt-4 border-t border-border-base/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onEdit(feedback);
                onClose();
              }}
              leftIcon={<Edit2 className="w-3.5 h-3.5" />}
            >
              Edit
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onDelete(feedback.id);
                onClose();
              }}
              className="text-rose-600 hover:text-rose-700"
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            >
              Delete
            </Button>
          </div>

          <div className="flex items-center gap-2">
            {feedback.status !== 'resolved' && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  onResolve(feedback.id);
                  onClose();
                }}
                leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
              >
                Mark Resolved
              </Button>
            )}
          </div>
        </div>
      </div>
    </Drawer>
  );
}

export default FeedbackDetailDrawer;

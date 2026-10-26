import React, { useState, useEffect } from 'react';
import { Dialog } from '../../../components/ui/Dialog';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { toast } from 'sonner';

export function TicketModal({
  isOpen,
  onClose,
  onSubmit,
  ticket = null, // if provided, editing; else creating
}) {
  const isEditing = !!ticket;

  const [formData, setFormData] = useState({
    title: '',
    customer: '',
    customerEmail: '',
    company: '',
    description: '',
    category: 'payments',
    severity: 'medium',
    priority: 'P2 - Medium',
    status: 'open',
    assignee: 'Alex Morgan',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title || '',
        customer: ticket.customer || '',
        customerEmail: ticket.customerEmail || '',
        company: ticket.company || '',
        description: ticket.description || '',
        category: ticket.category || 'payments',
        severity: ticket.severity || 'medium',
        priority: ticket.priority || 'P2 - Medium',
        status: ticket.status || 'open',
        assignee: ticket.assignee || 'Alex Morgan',
      });
      setErrors({});
    } else {
      setFormData({
        title: '',
        customer: '',
        customerEmail: '',
        company: '',
        description: '',
        category: 'payments',
        severity: 'medium',
        priority: 'P2 - Medium',
        status: 'open',
        assignee: 'Alex Morgan',
      });
      setErrors({});
    }
  }, [ticket, isOpen]);

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) {
      errs.title = 'Ticket title is required';
    } else if (formData.title.trim().length < 5) {
      errs.title = 'Title should be at least 5 characters';
    }
    if (!formData.customer.trim()) {
      errs.customer = 'Customer name is required';
    }
    if (!formData.customerEmail.trim()) {
      errs.customerEmail = 'Customer email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      errs.customerEmail = 'Please provide a valid email address';
    }
    if (!formData.company.trim()) {
      errs.company = 'Company name is required';
    }
    if (!formData.description.trim()) {
      errs.description = 'Technical description is required';
    } else if (formData.description.trim().length < 10) {
      errs.description = 'Description should be at least 10 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
      toast.success(
        isEditing
          ? 'Ticket updated successfully!'
          : 'New support ticket logged successfully!'
      );
    } catch (err) {
      toast.error(err.message || 'Failed to save ticket');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit Ticket · ${ticket.id}` : 'Log New Support Ticket'}
      description="Record customer technical incidents, assign severity levels, and route to engineering."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Ticket Title */}
        <Input
          label="Incident Title *"
          placeholder="e.g. 3DS SMS verification timeout on Safari iOS checkout"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          error={errors.title}
        />

        {/* Customer Information Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Customer Contact *"
            placeholder="e.g. Jane Doe"
            value={formData.customer}
            onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
            error={errors.customer}
          />
          <Input
            label="Customer Email *"
            type="email"
            placeholder="e.g. jane@acme.com"
            value={formData.customerEmail}
            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
            error={errors.customerEmail}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Company / Account *"
            placeholder="e.g. Acme Enterprise"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            error={errors.company}
          />
          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={[
              { value: 'payments', label: 'Payments & Billing' },
              { value: 'performance', label: 'Performance & Latency' },
              { value: 'auth_security', label: 'Auth & Security / SSO' },
              { value: 'integrations', label: 'Integrations & API' },
              { value: 'notifications', label: 'Notifications' },
              { value: 'general', label: 'General Technical Issue' },
            ]}
          />
        </div>

        {/* Severity, Priority, Status */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Select
            label="Severity"
            value={formData.severity}
            onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
            options={[
              { value: 'critical', label: 'Critical (Outage/P0)' },
              { value: 'high', label: 'High (Degraded/P1)' },
              { value: 'medium', label: 'Medium (Feature Bug/P2)' },
              { value: 'low', label: 'Low (Minor/P3)' },
            ]}
          />
          <Select
            label="Priority Level"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            options={[
              { value: 'P0 - Urgent', label: 'P0 - Urgent' },
              { value: 'P1 - High', label: 'P1 - High' },
              { value: 'P2 - Medium', label: 'P2 - Medium' },
              { value: 'P3 - Low', label: 'P3 - Low' },
            ]}
          />
          <Select
            label="Status"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            options={[
              { value: 'open', label: 'Open' },
              { value: 'in_progress', label: 'In Progress' },
              { value: 'waiting', label: 'Waiting on User' },
              { value: 'resolved', label: 'Resolved' },
            ]}
          />
        </div>

        {/* Assignee */}
        <Select
          label="Assigned Engineer"
          value={formData.assignee}
          onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
          options={[
            { value: 'Alex Morgan', label: 'Alex Morgan (Payments)' },
            { value: 'Sarah Chen', label: 'Sarah Chen (Platform / Core)' },
            { value: 'Marcus Vance', label: 'Marcus Vance (Infra / Perf)' },
            { value: 'Elena Rostova', label: 'Elena Rostova (Security)' },
            { value: 'Devin Taylor', label: 'Devin Taylor (Fullstack)' },
            { value: 'Unassigned', label: 'Unassigned' },
          ]}
        />

        {/* Technical Description */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-text-muted">
            Issue Description & Telemetry Notes *
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Detailed reproduction steps, logs, device OS versions, and impact details..."
            className={`w-full rounded-lg bg-surface border px-3 py-2 text-xs text-text-main placeholder-text-faint focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-colors ${
              errors.description ? 'border-red-500 ring-1 ring-red-500' : 'border-border-base'
            }`}
          />
          {errors.description && (
            <p className="text-red-500 text-[11px] font-medium">{errors.description}</p>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-border-base">
          <Button type="button" variant="ghost" size="sm" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="sm" loading={submitting}>
            {isEditing ? 'Save Changes' : 'Create Ticket'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

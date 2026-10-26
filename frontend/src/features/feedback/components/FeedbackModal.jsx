import React, { useState, useEffect } from 'react';
import { Dialog } from '../../../components/ui/Dialog';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { toast } from 'sonner';

export function FeedbackModal({
  isOpen,
  onClose,
  onSubmit,
  feedback = null, // if provided, editing; else creating
}) {
  const isEditing = !!feedback;

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    company: '',
    content: '',
    source: 'intercom',
    category: 'ui_ux',
    sentiment: 'neutral',
    priority: 'medium',
    status: 'open',
    associatedTheme: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (feedback) {
      setFormData({
        customerName: feedback.customerName || '',
        customerEmail: feedback.customerEmail || '',
        company: feedback.company || '',
        content: feedback.content || '',
        source: feedback.source || 'intercom',
        category: feedback.category || 'ui_ux',
        sentiment: feedback.sentiment || 'neutral',
        priority: feedback.priority || 'medium',
        status: feedback.status || 'open',
        associatedTheme: feedback.associatedTheme || '',
      });
      setErrors({});
    } else {
      setFormData({
        customerName: '',
        customerEmail: '',
        company: '',
        content: '',
        source: 'intercom',
        category: 'ui_ux',
        sentiment: 'neutral',
        priority: 'medium',
        status: 'open',
        associatedTheme: '',
      });
      setErrors({});
    }
  }, [feedback, isOpen]);

  const validate = () => {
    const errs = {};
    if (!formData.customerName.trim()) {
      errs.customerName = 'Customer name is required';
    }
    if (!formData.customerEmail.trim()) {
      errs.customerEmail = 'Customer email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      errs.customerEmail = 'Please provide a valid email address';
    }
    if (!formData.company.trim()) {
      errs.company = 'Company name is required';
    }
    if (!formData.content.trim()) {
      errs.content = 'Feedback text is required';
    } else if (formData.content.trim().length < 10) {
      errs.content = 'Feedback text should be at least 10 characters';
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
          ? 'Feedback updated successfully!'
          : 'New customer feedback recorded!'
      );
    } catch (err) {
      toast.error(err.message || 'Failed to save feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Customer Feedback' : 'Record Customer Feedback'}
      description="Manually ingest qualitative feedback or revise existing customer sentiment records."
      maxWidth="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer & Company row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Customer Name"
            placeholder="e.g. Jane Doe"
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            error={errors.customerName}
          />
          <Input
            label="Customer Email"
            type="email"
            placeholder="e.g. jane@company.com"
            value={formData.customerEmail}
            onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
            error={errors.customerEmail}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Company / Account Name"
            placeholder="e.g. Acme Enterprise"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            error={errors.company}
          />
          <Input
            label="Associated Theme (Optional)"
            placeholder="e.g. Checkout Timeout"
            value={formData.associatedTheme}
            onChange={(e) => setFormData({ ...formData, associatedTheme: e.target.value })}
          />
        </div>

        {/* Feedback text area */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-text-main">
            Feedback Verbatim Statement
          </label>
          <textarea
            rows={3}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Enter customer quote or verbatim support note..."
            className={`w-full p-3 bg-surface text-text-main placeholder:text-text-faint text-sm rounded-lg border transition-colors ${
              errors.content
                ? 'border-error focus:border-error focus:ring-1 focus:ring-error'
                : 'border-border-base focus:border-brand focus:ring-2 focus:ring-brand/20'
            }`}
          />
          {errors.content && <p className="text-xs text-error font-medium">{errors.content}</p>}
        </div>

        {/* Source, Category, Sentiment, Priority dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <Select
            label="Source"
            value={formData.source}
            onChange={(e) => setFormData({ ...formData, source: e.target.value })}
            options={[
              { value: 'intercom', label: 'Intercom' },
              { value: 'zendesk', label: 'Zendesk' },
              { value: 'app_store', label: 'App Store' },
              { value: 'g2', label: 'G2 Crowd' },
              { value: 'csv', label: 'CSV / File' },
            ]}
          />

          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={[
              { value: 'payments', label: 'Payments' },
              { value: 'performance', label: 'Performance' },
              { value: 'data_export', label: 'Data Export' },
              { value: 'notifications', label: 'Notifications' },
              { value: 'ui_ux', label: 'UI / UX' },
              { value: 'auth_security', label: 'Auth & Security' },
              { value: 'integrations', label: 'Integrations' },
            ]}
          />

          <Select
            label="Sentiment"
            value={formData.sentiment}
            onChange={(e) => setFormData({ ...formData, sentiment: e.target.value })}
            options={[
              { value: 'positive', label: 'Positive' },
              { value: 'neutral', label: 'Neutral' },
              { value: 'negative', label: 'Negative' },
            ]}
          />

          <Select
            label="Priority"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
            options={[
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' },
            ]}
          />
        </div>

        {/* Modal actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border-base/70">
          <Button variant="outline" size="sm" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" type="submit" isLoading={submitting}>
            {isEditing ? 'Save Changes' : 'Record Feedback'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}

export default FeedbackModal;

import React, { useState } from 'react';
import { Dialog } from '../../../components/ui/Dialog';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Select } from '../../../components/ui/Select';
import {
  Upload,
  FileSpreadsheet,
  Sparkles,
  CheckCircle2,
  FileText,
  AlertCircle,
  Database,
  ArrowRight,
} from 'lucide-react';
import { toast } from 'sonner';

export function ImportFeedbackModal({ isOpen, onClose, onImportSuccess }) {
  const [selectedSource, setSelectedSource] = useState('csv');
  const [isUploading, setIsUploading] = useState(false);
  const [fileSelected, setFileSelected] = useState(null);

  const handleSimulatedUpload = () => {
    if (!fileSelected && selectedSource === 'csv') {
      // Simulate file attached
      setFileSelected({ name: 'q3_customer_feedback_export.csv', size: '2.4 MB', records: 240 });
      return;
    }

    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      onClose();
      setFileSelected(null);
      toast.success('Successfully imported 240 customer feedback records!');
      if (onImportSuccess) onImportSuccess();
    }, 1200);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Import Customer Feedback"
      description="Upload raw customer tickets or connect support channels to extract themes and pain points."
      maxWidth="max-w-xl"
    >
      <div className="space-y-4">
        {/* Source selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-text-main">Feedback Ingestion Channel</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'csv', label: 'CSV / Excel Upload', icon: FileSpreadsheet },
              { id: 'zendesk', label: 'Zendesk (Mock API)', icon: Database },
              { id: 'intercom', label: 'Intercom (Mock API)', icon: Database },
            ].map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => setSelectedSource(src.id)}
                className={`p-2.5 rounded-xl border text-xs font-medium text-left flex flex-col gap-1.5 transition-all cursor-pointer ${
                  selectedSource === src.id
                    ? 'border-brand bg-brand-subtle/50 text-brand'
                    : 'border-border-base bg-surface hover:bg-surface-elevated text-text-muted'
                }`}
              >
                <src.icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{src.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Drop zone */}
        <div
          onClick={() => {
            if (!fileSelected) {
              setFileSelected({
                name: 'customer_support_tickets_oct2026.csv',
                size: '1.8 MB',
                records: 184,
              });
              toast.info('Sample customer feedback CSV loaded');
            }
          }}
          className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
            fileSelected
              ? 'border-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/20'
              : 'border-border-base hover:border-brand/60 bg-surface-elevated/30'
          }`}
        >
          {fileSelected ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-text-main">{fileSelected.name}</span>
              <span className="text-[11px] text-text-muted">
                {fileSelected.size} · {fileSelected.records} rows ready for ingestion
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFileSelected(null);
                }}
                className="text-[11px] text-rose-500 hover:underline mt-1"
              >
                Remove file
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-brand-subtle text-brand flex items-center justify-center">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-text-main">
                  Click to browse or drop CSV file here
                </p>
                <p className="text-[11px] text-text-muted mt-0.5">
                  Supports .csv and .xlsx with customer feedback columns (up to 25MB)
                </p>
              </div>
              <Badge variant="outline" size="xs" className="mt-1">
                Demo Sample CSV Ready
              </Badge>
            </div>
          )}
        </div>

        {/* Column Mapping Preview */}
        <div className="p-3 bg-surface-elevated rounded-xl border border-border-base text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-text-main text-[11px]">Schema Auto-Detection</span>
            <Badge variant="success" size="xs">5 / 5 Fields Mapped</Badge>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-text-muted">
            <div>Customer Name: <span className="font-mono text-text-main">customer_name</span></div>
            <div>Feedback Content: <span className="font-mono text-text-main">feedback_text</span></div>
            <div>Channel / Source: <span className="font-mono text-text-main">source</span></div>
            <div>Date Created: <span className="font-mono text-text-main">timestamp</span></div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border-base/70">
          <Button variant="outline" size="sm" onClick={onClose} disabled={isUploading}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            isLoading={isUploading}
            onClick={handleSimulatedUpload}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            {fileSelected ? 'Process & Ingest Records' : 'Select Sample CSV'}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export function RunAiAnalysisModal({ isOpen, onClose, onAnalysisComplete }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [modelProvider, setModelProvider] = useState('groq_fastapi');

  const handleRunAnalysis = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onClose();
      toast.success('Simulated analysis ready. Opening workspace evidence.');
      if (onAnalysisComplete) onAnalysisComplete();
    }, 1500);
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Run AI Feedback Clustering"
      description="Simulated analysis only. Opens feedback themes and customer evidence; no model provider is called."
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        <div className="p-3.5 bg-brand-subtle/50 rounded-xl border border-brand/20 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-brand font-semibold">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>FastAPI LangChain Orchestration</span>
          </div>
          <p className="text-[11px] text-text-muted leading-relaxed">
            In production, this triggers the FastAPI background worker at{' '}
            <code className="text-brand font-mono">/api/v1/workspaces/{'{wsId}'}/insights/analyze</code>.
            In development mock mode, high-fidelity deterministic clusters are returned.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-medium text-text-main">Configured LLM Pipeline</label>
          <div className="p-3 rounded-lg border border-border-base bg-surface-elevated/40 text-xs flex items-center justify-between">
            <div className="flex flex-col">
              <span className="font-semibold text-text-main">Groq / Gemini PM Agent</span>
              <span className="text-[11px] text-text-muted">Zero-shot clustering + sentiment extraction</span>
            </div>
            <Badge variant="warning" size="xs">Simulated Mock</Badge>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border-base/70">
          <Button variant="outline" size="sm" onClick={onClose} disabled={isProcessing}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            isLoading={isProcessing}
            onClick={handleRunAnalysis}
            leftIcon={<Sparkles className="w-3.5 h-3.5" />}
          >
            {isProcessing ? 'Analyzing Themes...' : 'Initiate AI Analysis'}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

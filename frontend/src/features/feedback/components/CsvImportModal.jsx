import {parseFeedbackCsv} from '../../../domain/csvImport';
import React, { useState } from 'react';
import { Dialog } from '../../../components/ui/Dialog';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Database,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';

export function CsvImportModal({ isOpen, onClose, onImportSuccess }) {
  const [file, setFile] = useState(null);
  const [parsedRows, setParsedRows] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFile = async (event) => {
    const selected=event.target.files?.[0]; if(!selected)return;
    try {
      if(!selected.name.toLowerCase().endsWith('.csv'))throw new Error('Choose a .csv file.');
      if(selected.size>5*1024*1024)throw new Error('CSV limit is 5 MB.');
      const rows=parseFeedbackCsv(await selected.text());
      setParsedRows(rows);setFile({name:selected.name,size:`${(selected.size/1024).toFixed(1)} KB`});
    } catch(error) { toast.error(error.message);setParsedRows([]);setFile(null); }
    event.target.value='';
  };

  // Sample data generator for mock import
  const handleLoadSampleCsv = () => {
    const demoRows = [
      {
        customerName: 'Siddharth Rao',
        customerEmail: 'siddharth@cloudmatrix.io',
        company: 'CloudMatrix Technologies',
        content: 'The new virtualized feedback table rendered 2,000 items with zero lag. Fantastic speed improvement!',
        source: 'csv',
        category: 'performance',
        sentiment: 'positive',
        priority: 'medium',
      },
      {
        customerName: 'Rachel Green',
        customerEmail: 'rachel@manhattanretail.com',
        company: 'Manhattan Retail Group',
        content: 'Invoice download fails with 504 Gateway Timeout when billing cycle has more than 50 line items.',
        source: 'csv',
        category: 'payments',
        sentiment: 'negative',
        priority: 'high',
      },
      {
        customerName: 'Kenji Takahashi',
        customerEmail: 'kenji@tokyosystems.jp',
        company: 'Tokyo Systems Corp',
        content: 'Would love an option to export weekly feedback themes directly to Slack webhook channels.',
        source: 'csv',
        category: 'integrations',
        sentiment: 'neutral',
        priority: 'low',
      },
    ];

    setFile({
      name: 'q3_enterprise_feedback_export.csv',
      size: '1.4 MB',
      recordCount: demoRows.length,
    });
    setParsedRows(demoRows);
    toast.info('Sample customer feedback CSV loaded with 3 mapped records');
  };

  const handleProcessImport = async () => {
    if (!parsedRows || parsedRows.length === 0) {
      toast.error('Please select or load a CSV file first');
      return;
    }

    setIsProcessing(true);
    try {
      await onImportSuccess(parsedRows);
      toast.success(`Successfully imported ${parsedRows.length} customer feedback records!`);
      setFile(null);
      setParsedRows([]);
      onClose();
    } catch (err) {
      toast.error(err.message || 'Import failed. Please check CSV format.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Import Customer Feedback Dataset"
      description="Ingest multi-row customer feedback files with automatic column schema mapping."
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Upload drop zone */}
        {!file ? (
          <div
            className="border-2 border-dashed border-border-base hover:border-brand/60 rounded-xl p-8 text-center bg-surface-elevated/30 transition-all cursor-pointer space-y-3"
          >
            <div className="w-12 h-12 rounded-full bg-brand-subtle text-brand mx-auto flex items-center justify-center">
              <Upload className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text-main">
                Upload customer feedback CSV
              </p>
              <p className="text-xs text-text-muted mt-1">
                Supports .csv up to 5 MB with columns: customer_name, content, source, sentiment
              </p>
            </div>
            <label className="block text-xs">Choose CSV file<input aria-label="Choose CSV file" type="file" accept=".csv,text/csv" onChange={handleFile} className="block mt-2 w-full text-xs" /></label>
            <div className="pt-2">
              <Button variant="secondary" size="xs" onClick={handleLoadSampleCsv}>
                Load Demo Sample CSV
              </Button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl bg-surface-elevated/60 border border-border-base flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                <FileSpreadsheet className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-text-main">{file.name}</p>
                <p className="text-[11px] text-text-muted">
                  {file.size} · {parsedRows.length} rows ready for ingestion
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                setFile(null);
                setParsedRows([]);
              }}
              className="text-rose-600 hover:text-rose-700"
              leftIcon={<Trash2 className="w-3.5 h-3.5" />}
            >
              Remove
            </Button>
          </div>
        )}

        {/* Column Mapping Preview */}
        {parsedRows.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-text-main">
                Detected Column Mapping & Preview
              </span>
              <Badge variant="success" size="xs">
                6 / 6 Columns Auto-Mapped
              </Badge>
            </div>

            <div className="border border-border-base rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-surface-elevated border-b border-border-base text-text-muted font-medium">
                  <tr>
                    <th className="py-2 px-3">Customer</th>
                    <th className="py-2 px-3">Company</th>
                    <th className="py-2 px-3">Feedback Content</th>
                    <th className="py-2 px-3">Category</th>
                    <th className="py-2 px-3">Sentiment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base/60">
                  {parsedRows.map((r, i) => (
                    <tr key={i} className="hover:bg-surface-elevated/30">
                      <td className="py-2 px-3 font-semibold text-text-main">{r.customerName}</td>
                      <td className="py-2 px-3 text-text-muted">{r.company}</td>
                      <td className="py-2 px-3 text-text-main line-clamp-1">"{r.content}"</td>
                      <td className="py-2 px-3 capitalize text-text-muted">{r.category}</td>
                      <td className="py-2 px-3 capitalize">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${
                            r.sentiment === 'positive'
                              ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                              : r.sentiment === 'negative'
                              ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                              : 'bg-surface-elevated text-text-muted'
                          }`}
                        >
                          {r.sentiment}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal actions */}
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border-base/70">
          <Button variant="outline" size="sm" onClick={onClose} disabled={isProcessing}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!file || parsedRows.length === 0}
            isLoading={isProcessing}
            onClick={handleProcessImport}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
          >
            Confirm & Ingest Records
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default CsvImportModal;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareQuote,
  Sliders,
  FileText,
  ArrowRight,
  TrendingUp,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Filter,
} from 'lucide-react';

export function InteractivePreviewShowcase() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Product Overview', icon: LayoutDashboard, route: '/app/ws_001/overview' },
    { id: 'feedback', label: 'Feedback Ingestion', icon: MessageSquareQuote, route: '/app/ws_001/feedback' },
    { id: 'prioritization', label: 'RICE Priority Engine', icon: Sliders, route: '/app/ws_001/prioritization' },
    { id: 'prds', label: '17-Section PRD Studio', icon: FileText, route: '/app/ws_001/prds' },
  ];

  return (
    <section id="preview" className="py-16 bg-surface/50 border-y border-border-base relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-subtle text-brand text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Workspace Tour</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-main tracking-tight">
              Explore Core Product Modules
            </h2>
            <p className="text-sm text-text-muted mt-1 max-w-xl">
              Inspect how the AI Copilot transforms unstructured support tickets and user signals into verifiable engineering deliverables.
            </p>
          </div>

          {/* Quick link to live workspace */}
          <Link
            to={tabs.find((t) => t.id === activeTab)?.route || '/app/ws_001/overview'}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:text-brand-hover transition-colors group self-start md:self-auto"
          >
            <span>Launch this module in full app</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Tab Navigation Strip */}
        <div className="flex border-b border-border-base overflow-x-auto no-scrollbar gap-2 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold whitespace-nowrap border-b-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-brand text-brand bg-brand-subtle/40 rounded-t-lg'
                    : 'border-transparent text-text-muted hover:text-text-main hover:bg-surface-elevated/50 rounded-t-lg'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-brand' : 'text-text-muted'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Preview Frame */}
        <div className="bg-surface rounded-2xl border border-border-base shadow-xl overflow-hidden transition-all duration-300">
          {/* Mock Window Header */}
          <div className="bg-surface-elevated px-4 py-3 border-b border-border-base flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-400 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
              <span className="text-xs font-mono text-text-muted ml-2 hidden sm:inline-block">
                ai-pm-copilot.internal/app/ws_001/{activeTab}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-success/15 text-success border border-success/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
                Live Mock Data Active
              </span>
              <Link
                to={tabs.find((t) => t.id === activeTab)?.route || '/app/ws_001/overview'}
                className="text-[11px] text-text-muted hover:text-text-main flex items-center gap-1 font-medium transition-colors"
              >
                <span>Open Full</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Interactive Screen Content */}
          <div className="p-4 sm:p-6 bg-app min-h-[380px]">
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {/* Mini KPI row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-surface p-3.5 rounded-xl border border-border-base shadow-2xs">
                    <p className="text-[11px] font-medium text-text-muted">Total Feedback Signals</p>
                    <p className="text-2xl font-bold text-text-main mt-0.5">12</p>
                    <p className="text-[10px] text-success flex items-center gap-1 mt-1 font-medium">
                      <TrendingUp className="w-3 h-3" /> +18.4% vs last period
                    </p>
                  </div>

                  <div className="bg-surface p-3.5 rounded-xl border border-border-base shadow-2xs">
                    <p className="text-[11px] font-medium text-text-muted">Active Support Tickets</p>
                    <p className="text-2xl font-bold text-text-main mt-0.5">8</p>
                    <p className="text-[10px] text-text-muted mt-1 font-medium">
                      2 breached SLA risk
                    </p>
                  </div>

                  <div className="bg-surface p-3.5 rounded-xl border border-border-base shadow-2xs">
                    <p className="text-[11px] font-medium text-text-muted">Customer Sentiment</p>
                    <p className="text-2xl font-bold text-brand mt-0.5">72%</p>
                    <p className="text-[10px] text-success flex items-center gap-1 mt-1 font-medium">
                      <TrendingUp className="w-3 h-3" /> +4.2 pts velocity
                    </p>
                  </div>

                  <div className="bg-surface p-3.5 rounded-xl border border-border-base shadow-2xs">
                    <p className="text-[11px] font-medium text-text-muted">RICE Ranked Features</p>
                    <p className="text-2xl font-bold text-text-main mt-0.5">6</p>
                    <p className="text-[10px] text-brand flex items-center gap-1 mt-1 font-medium">
                      17-section PRDs ready
                    </p>
                  </div>
                </div>

                {/* Split row: Pain point rankings & AI advisory */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-surface p-4 rounded-xl border border-border-base shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-text-main uppercase tracking-wider">
                        Ranked Pain Points
                      </h4>
                      <span className="text-[10px] font-medium text-text-muted">6 identified clusters</span>
                    </div>

                    <div className="space-y-2">
                      <div className="p-2.5 rounded-lg bg-surface-elevated/70 border border-border-base flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-error/15 text-error">
                              CRITICAL
                            </span>
                            <span className="text-xs font-semibold text-text-main truncate">
                              Multi-currency checkout verification timeout
                            </span>
                          </div>
                          <p className="text-[11px] text-text-muted mt-1 truncate">
                            "Payment webhook takes &gt; 45s on European cross-border cards..."
                          </p>
                        </div>
                        <span className="text-xs font-bold text-error shrink-0">9.4/10</span>
                      </div>

                      <div className="p-2.5 rounded-lg bg-surface-elevated/70 border border-border-base flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-warning/15 text-warning">
                              HIGH
                            </span>
                            <span className="text-xs font-semibold text-text-main truncate">
                              CSV export missing timestamp precision
                            </span>
                          </div>
                          <p className="text-[11px] text-text-muted mt-1 truncate">
                            "Weekly analytics sync breaks because timestamps truncate to date..."
                          </p>
                        </div>
                        <span className="text-xs font-bold text-warning shrink-0">8.1/10</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface p-4 rounded-xl border border-border-base shadow-2xs space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 rounded bg-brand flex items-center justify-center text-white">
                          <Sparkles className="w-3 h-3" />
                        </div>
                        <h4 className="text-xs font-bold text-text-main">
                          AI Strategic Recommendation
                        </h4>
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed">
                        "Checkout timeouts impact 42% of revenue-generating transactions in EU cohorts. Resolving webhook retry logic achieves the highest RICE score (2,880) and unblocks $180k MRR."
                      </p>
                    </div>

                    <div className="pt-2 border-t border-border-base flex items-center justify-between">
                      <span className="text-[10px] text-text-muted">Evidence: 8 customer feedback items & support tickets</span>
                      <Link
                        to="/app/ws_001/overview"
                        className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Evidence</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'feedback' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="flex items-center justify-between bg-surface p-3 rounded-lg border border-border-base">
                  <div className="flex items-center gap-2">
                    <Filter className="w-3.5 h-3.5 text-text-muted" />
                    <span className="text-xs font-medium text-text-muted">Active Filter:</span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-brand-subtle text-brand">
                      All Sources (Support Queue, CSV Ingestion)
                    </span>
                  </div>
                  <span className="text-xs text-text-muted font-medium">12 total signals synced</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="bg-surface p-3.5 rounded-xl border border-border-base space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-text-main">Alice Walker (Walker Enterprises)</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-brand-subtle text-brand">
                        Customer Feedback
                      </span>
                    </div>
                    <p className="text-xs text-text-muted italic">
                      "Exporting raw customer feedback to CSV would significantly accelerate our Monday executive sync."
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-success/15 text-success font-medium">Positive</span>
                      <span className="px-1.5 py-0.5 rounded bg-surface-elevated text-text-muted font-medium">Category: Data Export</span>
                    </div>
                  </div>

                  <div className="bg-surface p-3.5 rounded-xl border border-border-base space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-text-main">Marcus Thorne (OmniPay Global)</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-brand-subtle text-brand">
                        Support Ticket
                      </span>
                    </div>
                    <p className="text-xs text-text-muted italic">
                      "Payment verification modal spins indefinitely on Safari iOS 18 when 3D Secure triggers."
                    </p>
                    <div className="flex items-center gap-2 pt-1 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-error/15 text-error font-medium">Critical Negative</span>
                      <span className="px-1.5 py-0.5 rounded bg-surface-elevated text-text-muted font-medium">Category: Payments</span>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Link
                    to="/app/ws_001/feedback"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <span>Manage all feedback, filter sentiments, or import CSV batches</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'prioritization' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="bg-surface p-3 rounded-lg border border-border-base flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-main">Formula: (Reach × Impact × Confidence) / Effort</span>
                  <span className="text-text-muted">Deterministic ranking · Zero division safeguards</span>
                </div>

                <div className="space-y-2">
                  <div className="bg-surface p-3 rounded-xl border border-border-base flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-brand text-white flex items-center justify-center text-xs font-bold shrink-0">
                        #1
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-text-main truncate">
                          Automated Stripe Webhook Idempotency & Retry
                        </p>
                        <p className="text-[11px] text-text-muted">
                          Reach: 2,400 · Impact: 3.0 (Massive) · Conf: 80% · Effort: 2.0 mo
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-base font-extrabold text-brand">2,880</span>
                      <p className="text-[10px] text-success font-semibold">Tier 1 · Immediate Sprint</p>
                    </div>
                  </div>

                  <div className="bg-surface p-3 rounded-xl border border-border-base flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-full bg-surface-elevated text-text-main flex items-center justify-center text-xs font-bold shrink-0">
                        #2
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-text-main truncate">
                          Export Unstructured Feedback to CSV / Parquet
                        </p>
                        <p className="text-[11px] text-text-muted">
                          Reach: 1,800 · Impact: 2.0 (High) · Conf: 90% · Effort: 1.5 mo
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-base font-extrabold text-text-main">2,160</span>
                      <p className="text-[10px] text-brand font-semibold">Tier 1 · Next Sprint</p>
                    </div>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Link
                    to="/app/ws_001/prioritization"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <span>Open full RICE prioritization matrix in workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'prds' && (
              <div className="space-y-3 animate-in fade-in duration-200">
                <div className="bg-surface p-4 rounded-xl border border-border-base space-y-3">
                  <div className="flex items-center justify-between border-b border-border-base pb-2">
                    <div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-subtle text-brand uppercase">
                        Section 3: Problem Statement
                      </span>
                      <h4 className="text-xs font-bold text-text-main mt-1">
                        PRD: Stripe Webhook Idempotency & Fast Failover
                      </h4>
                    </div>
                    <span className="text-[11px] text-text-muted">17 structured sections ready</span>
                  </div>

                  <p className="text-xs text-text-muted leading-relaxed font-mono bg-surface-elevated p-3 rounded-lg border border-border-base">
                    "Currently, cross-border payment webhooks experience a 45-second latency tail. Under concurrent retry spikes, lack of distributed idempotency keys causes duplicate debit events and false timeout screens."
                  </p>

                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-text-main uppercase tracking-wider">
                      Generated Acceptance Criteria (Gherkin):
                    </span>
                    <pre className="text-[11px] text-text-muted bg-surface-elevated p-2.5 rounded-lg border border-border-base font-mono overflow-x-auto">
                      {`Scenario: Duplicate webhook payload received within 60s
  Given a webhook event with idempotency_key "evt_109283"
  When the payment service receives a retry event with identical key
  Then return HTTP 200 without executing secondary debit transaction`}
                    </pre>
                  </div>
                </div>

                <div className="text-center pt-1">
                  <Link
                    to="/app/ws_001/prds"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <span>Generate complete 17-section PRDs in PRD Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractivePreviewShowcase;

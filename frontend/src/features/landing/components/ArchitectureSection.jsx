import React from 'react';
import { Link } from 'react-router-dom';
import {
  Server,
  CheckCircle2,
  Code2,
  ArrowRight,
} from 'lucide-react';

export function ArchitectureSection() {
  const integrations = [
    {
      module: 'Customer Feedback Management',
      endpoint: '/api/v1/workspaces/{id}/feedback',
      status: 'Fully Operational (Mock & API Ready)',
      statusType: 'ready',
      description: 'Create, search, filter, batch import, and delete feedback with multi-tenant storage isolation.',
      route: '/app/ws_001/feedback',
    },
    {
      module: 'Support Tickets & SLA Tracking',
      endpoint: '/api/v1/workspaces/{id}/tickets',
      status: 'Fully Operational (Mock & API Ready)',
      statusType: 'ready',
      description: 'Manage ticket status transitions, reassign engineers, and monitor SLA breach risk countdowns.',
      route: '/app/ws_001/tickets',
    },
    {
      module: 'Product Overview & KPIs',
      endpoint: '/api/v1/workspaces/{id}/analytics/overview',
      status: 'Fully Operational (Mock & API Ready)',
      statusType: 'ready',
      description: 'Dynamic sentiment distribution, period-over-period trend charts, and pain point rankings.',
      route: '/app/ws_001/overview',
    },
    {
      module: 'Product Analytics & Retention Funnel',
      endpoint: '/api/v1/workspaces/{id}/analytics',
      status: 'Fully Operational (Mock & API Ready)',
      statusType: 'ready',
      description: 'Multi-interval date range switching, 6-week cohort heatmap, and feature adoption velocity.',
      route: '/app/ws_001/analytics',
    },
    {
      module: 'LangChain AI Theme Clustering',
      endpoint: '/api/v1/workspaces/{id}/insights/analyze',
      status: 'Phase 3 Backend Contract Documented',
      statusType: 'backend',
      description: 'Contract specified in API_CONTRACT.md for LangChain unsupervised clustering background job.',
      route: '/app/ws_001/insights',
    },
    {
      module: '17-Section PRD Generation Engine',
      endpoint: '/api/v1/workspaces/{id}/prds/generate',
      status: 'Phase 4 Backend Contract Documented',
      statusType: 'backend',
      description: 'Contract specified for LLM section synthesis with cited evidence grounding.',
      route: '/app/ws_001/prds',
    },
  ];

  return (
    <section id="architecture" className="py-20 bg-surface/40 border-y border-border-base relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-subtle text-brand text-xs font-semibold">
            <Server className="w-3.5 h-3.5" />
            <span>Dual-Mode Architecture & API Contracts</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            Transparent Engineering Architecture
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto">
            Decoupled frontend client state with a zero-friction dual-mode adapter for Python FastAPI.
          </p>
        </div>

        {/* Architecture Diagram Card */}
        <div className="bg-surface rounded-2xl border border-border-base p-6 sm:p-8 shadow-sm mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Flow (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Dual-Mode Client Data Architecture
              </span>

              <div className="p-4 rounded-xl bg-app border border-border-base font-mono text-xs text-text-muted space-y-3">
                <div className="flex items-center justify-between text-text-main font-semibold pb-2 border-b border-border-base">
                  <span className="flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-brand" />
                    React 19 Frontend Client Layer
                  </span>
                  <span className="text-[10px] text-brand">Vite 8 + Tailwind v4</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-surface border border-border-base space-y-1">
                    <span className="text-[11px] font-bold text-success block">
                      MODE A: Mock In-Memory (Active)
                    </span>
                    <span className="text-[10px] text-text-muted">
                      VITE_USE_MOCK_API=true
                    </span>
                    <p className="text-[10px] text-text-muted mt-1 leading-snug">
                      Instant client-side testing, persistent localStorage, isolated workspaces.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-surface border border-border-base space-y-1">
                    <span className="text-[11px] font-bold text-brand block">
                      MODE B: Python FastAPI
                    </span>
                    <span className="text-[10px] text-text-muted">
                      VITE_USE_MOCK_API=false
                    </span>
                    <p className="text-[10px] text-text-muted mt-1 leading-snug">
                      Dispatches Axios HTTP requests to port 8000 with CORS credentials.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-text-muted">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Preserved Axios Client
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Zero Backend Breaking Changes
                </span>
              </div>
            </div>

            {/* Contract Summary (5 cols) */}
            <div className="lg:col-span-5 bg-surface-elevated/50 p-6 rounded-xl border border-border-base space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-text-main uppercase tracking-wider">
                  Contract Compliance
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-subtle text-brand">
                  docs/API_CONTRACT.md
                </span>
              </div>

              <p className="text-xs text-text-muted leading-relaxed">
                All frontend request schemas, response models, parameter validators, and error payloads strictly mirror the backend team's FastAPI REST contract.
              </p>

              <div className="p-3 rounded-lg bg-surface border border-border-base text-xs space-y-1 font-mono">
                <span className="text-[10px] text-text-muted">Base URL:</span>
                <p className="text-text-main font-semibold">http://localhost:8000/api/v1</p>
                <span className="text-[10px] text-text-muted mt-2 block">Environment Toggle:</span>
                <p className="text-success font-semibold">frontend/.env (VITE_USE_MOCK_API)</p>
              </div>

              <Link
                to="/app/ws_001/overview"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-text-main bg-surface hover:bg-surface-elevated border border-border-base rounded-lg transition-colors"
              >
                <span>Explore Live Workspace in Mock Mode</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Integration Status Table */}
        <div className="bg-surface rounded-2xl border border-border-base overflow-hidden shadow-xs">
          <div className="p-4 sm:p-5 border-b border-border-base flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-text-main">Module Integration Matrix</h3>
              <p className="text-xs text-text-muted mt-0.5">
                Honest reporting of frontend-ready vs backend-dependent capabilities
              </p>
            </div>
            <span className="text-xs font-semibold text-text-muted">6 Key Endpoints</span>
          </div>

          <div className="divide-y divide-border-base">
            {integrations.map((item) => (
              <div
                key={item.module}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-elevated/40 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-text-main">{item.module}</span>
                    <span className="text-[11px] font-mono text-text-muted bg-surface-elevated px-2 py-0.5 rounded border border-border-base">
                      {item.endpoint}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">{item.description}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                      item.statusType === 'ready'
                        ? 'text-success bg-success/15 border-success/30'
                        : 'text-brand bg-brand-subtle border-brand/30'
                    }`}
                  >
                    {item.status}
                  </span>
                  <Link
                    to={item.route}
                    className="text-xs font-semibold text-brand hover:underline inline-flex items-center gap-1"
                  >
                    <span>View</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ArchitectureSection;

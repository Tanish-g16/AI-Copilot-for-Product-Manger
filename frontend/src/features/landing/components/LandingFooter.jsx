import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../../hooks/useTheme';
import { Sparkles, Sun, Moon } from 'lucide-react';

export function LandingFooter() {
  const { theme, toggleTheme } = useTheme();

  const productLinks = [
    { label: 'Product Overview', href: '/app/ws_001/overview' },
    { label: 'Customer Feedback', href: '/app/ws_001/feedback' },
    { label: 'Support Tickets & SLA', href: '/app/ws_001/tickets' },
    { label: 'Product Telemetry', href: '/app/ws_001/analytics' },
    { label: 'RICE Prioritization', href: '/app/ws_001/prioritization' },
    { label: '17-Section PRDs', href: '/app/ws_001/prds' },
    { label: 'Roadmap & Kanban', href: '/app/ws_001/roadmap' },
  ];

  const architectureLinks = [
    { label: 'FastAPI REST Contract', href: '#architecture' },
    { label: 'Dual-Mode Mock Adapter', href: '#architecture' },
    { label: 'Multi-Tenant Isolation', href: '#features' },
    { label: 'Interactive RICE Calculator', href: '#calculator' },
    { label: 'Workflow Pipeline', href: '#workflow' },
  ];

  return (
    <footer className="bg-surface border-t border-border-base pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white shadow-xs">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold text-text-main tracking-tight">
                AI Product Manager Copilot
              </span>
            </Link>

            <p className="text-xs text-text-muted max-w-sm leading-relaxed">
              An intelligent, unified workspace for modern Product Managers to aggregate customer feedback, calculate objective RICE priorities, generate complete 17-section PRDs, and deliver roadmaps with confidence.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-success/15 text-success border border-success/30">
                <span className="w-1.5 h-1.5 rounded-full bg-success" />
                Frontend Mock Mode Active
              </span>
              <span className="text-[11px] text-text-muted">
                FastAPI Port 8000 Ready
              </span>
            </div>
          </div>

          {/* Product Modules */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-main">
              Product Modules
            </h3>
            <ul className="space-y-2 text-xs">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-text-muted hover:text-text-main transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture & Specs */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-text-main">
              Architecture & Specs
            </h3>
            <ul className="space-y-2 text-xs">
              {architectureLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-text-main transition-colors inline-flex items-center gap-1"
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border-base flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div>
            <p>© 2026 AI Product Manager Copilot. Designed with Linear & Stripe aesthetics.</p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-text-muted hover:text-text-main hover:bg-surface-elevated transition-colors border border-border-base"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
            <Link
              to="/login"
              className="text-text-muted hover:text-text-main transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/app/ws_001/overview"
              className="text-brand font-semibold hover:underline"
            >
              Live Demo Workspace
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default LandingFooter;

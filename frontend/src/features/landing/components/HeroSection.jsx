import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Sliders,
  CheckCircle2,
} from 'lucide-react';

export function HeroSection({ onExploreClick }) {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" aria-labelledby="hero-heading">
      {/* Ambient background glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] sm:w-[800px] h-[360px] sm:h-[480px] bg-brand/10 dark:bg-brand/15 blur-3xl pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-subtle border border-brand/20 text-brand text-xs font-medium shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-brand" />
            <span className="font-semibold">AI Product Manager Copilot</span>
            <span className="text-text-muted">·</span>
            <span>Customer Feedback to Prioritized Roadmaps</span>
          </div>

          {/* Main Headline */}
          <h1
            id="hero-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-main tracking-tight leading-[1.12]"
          >
            Turn Customer Chaos Into{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-indigo-500 dark:from-indigo-400 dark:to-brand">
              High-Impact Roadmaps.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed font-normal">
            Analyze customer feedback, extract recurring friction themes, calculate objective RICE feature priorities, and generate engineering-ready PRDs with data-backed reasoning.
          </p>

          {/* CTA Group: Differentiated Sign In vs Launch Live Demo */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/app/ws_001/overview"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer group"
            >
              <span>Launch Live Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              to="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-text-main bg-surface hover:bg-surface-elevated border border-border-base rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <span>Sign In</span>
            </Link>

            <button
              type="button"
              onClick={onExploreClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-text-muted hover:text-text-main hover:bg-surface-elevated/60 rounded-xl transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5 text-brand" />
              <span>Interactive RICE Simulator</span>
            </button>
          </div>

          {/* Trust points / highlights */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-text-muted">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>Customer Feedback Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>AI Theme Extraction</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>RICE Prioritization Matrix</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span>FastAPI Dual-Mode Ready</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

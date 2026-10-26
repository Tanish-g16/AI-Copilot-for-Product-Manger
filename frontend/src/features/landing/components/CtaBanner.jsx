import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle2, Sliders } from 'lucide-react';

export function CtaBanner({ onScrollToCalculator }) {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-brand to-indigo-700 text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-2xl">
          {/* Subtle decorative circles */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute left-10 -top-10 w-60 h-60 bg-white/10 rounded-full blur-xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold text-white">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Experience Next-Gen Product Management</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Ready to Turn Customer Chaos Into Clear Roadmaps?
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
              Jump straight into our interactive workspace. Review real customer feedback, recalculate RICE priorities, and inspect 17-section PRDs right in your browser.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/app/ws_001/overview"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-brand bg-white hover:bg-slate-50 rounded-xl shadow-lg transition-transform hover:scale-102 cursor-pointer group"
              >
                <span>Launch Live Demo</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors cursor-pointer"
              >
                <span>Sign In</span>
              </Link>

              <button
                type="button"
                onClick={onScrollToCalculator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <Sliders className="w-4 h-4" />
                <span>RICE Simulator</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/70">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                Interactive Mock Workspaces
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                FastAPI Backend Ready
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                Zero-Latency Client State
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;

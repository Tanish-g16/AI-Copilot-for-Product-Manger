import React, { useState, useId } from 'react';
import { Link } from 'react-router-dom';
import {
  Calculator,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export function InteractiveRiceCalculator() {
  const [reach, setReach] = useState(2500);
  const [impact, setImpact] = useState(2.0); // 3.0 massive, 2.0 high, 1.0 medium, 0.5 low, 0.25 minimal
  const [confidence, setConfidence] = useState(0.8); // 1.0 high, 0.8 medium, 0.5 low
  const [effort, setEffort] = useState(1.5); // person-months

  const reachInputId = useId();
  const effortInputId = useId();

  // RICE = (Reach * Impact * Confidence) / Effort
  const safeEffort = effort > 0 ? effort : 0.5;
  const rawScore = (reach * impact * confidence) / safeEffort;
  const riceScore = Math.round(rawScore);

  const getPriorityTier = (score) => {
    if (score >= 2000) {
      return {
        tier: 'Tier 1 (P0)',
        label: 'Top Priority · Immediate Sprint Handover',
        color: 'text-success bg-success/15 border-success/30',
        recommendation: 'Generate 17-section PRD immediately and align tech leads.',
      };
    }
    if (score >= 1000) {
      return {
        tier: 'Tier 2 (P1)',
        label: 'High Value · Target Next Sprint Horizon',
        color: 'text-brand bg-brand-subtle border-brand/30',
        recommendation: 'Gather additional customer quotes to validate effort estimate.',
      };
    }
    if (score >= 500) {
      return {
        tier: 'Tier 3 (P2)',
        label: 'Moderate Return · Candidate for Q2/Q3 Roadmap',
        color: 'text-warning bg-warning/15 border-warning/30',
        recommendation: 'Cluster related customer tickets before sizing commitment.',
      };
    }
    return {
      tier: 'Tier 4 (Deprioritized)',
      label: 'Low Leverage · Re-evaluate Scope or Effort',
      color: 'text-text-muted bg-surface-elevated border-border-base',
      recommendation: 'High engineering effort outweighs current customer volume.',
    };
  };

  const currentTier = getPriorityTier(riceScore);

  const impactOptions = [
    { value: 3.0, label: '3.0 Massive' },
    { value: 2.0, label: '2.0 High' },
    { value: 1.0, label: '1.0 Medium' },
    { value: 0.5, label: '0.5 Low' },
    { value: 0.25, label: '0.25 Minimal' },
  ];

  const confidenceOptions = [
    { value: 1.0, label: '100% High Data' },
    { value: 0.8, label: '80% Medium Data' },
    { value: 0.5, label: '50% Exploratory' },
  ];

  return (
    <section id="calculator" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-subtle text-brand text-xs font-semibold">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Simulator</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            Interactive RICE Priority Simulator
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto">
            Eliminate subjective product debates. See how mathematical Reach, Impact, Confidence, and Effort interact in real-time.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="max-w-4xl mx-auto bg-surface rounded-2xl border border-border-base shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-base">
            {/* Input Controls (Left Column, 7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-2 border-b border-border-base">
                <span className="text-xs font-bold uppercase tracking-wider text-text-main">
                  Input Parameters
                </span>
                <span className="text-[11px] text-text-muted font-mono">
                  (R × I × C) / E
                </span>
              </div>

              {/* 1. Reach Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={reachInputId} className="font-semibold text-text-main flex items-center gap-1.5 cursor-pointer">
                    <span>Reach</span>
                    <span className="text-[10px] text-text-muted font-normal">
                      (Customers affected / quarter)
                    </span>
                  </label>
                  <span className="font-mono font-bold text-brand text-sm">
                    {reach.toLocaleString()} users
                  </span>
                </div>
                <input
                  id={reachInputId}
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  value={reach}
                  onChange={(e) => setReach(Number(e.target.value))}
                  className="w-full accent-brand cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-text-muted font-mono">
                  <span>200</span>
                  <span>5,000</span>
                  <span>10,000</span>
                </div>
              </div>

              {/* 2. Impact Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-main">Impact Multiplier</span>
                  <span className="font-mono text-text-muted text-[11px]">
                    {impact}x boost
                  </span>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {impactOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setImpact(opt.value)}
                      className={`px-2 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-center ${
                        impact === opt.value
                          ? 'bg-brand text-white border-brand shadow-xs'
                          : 'bg-surface-elevated text-text-muted hover:text-text-main border-border-base'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Confidence Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-text-main">Confidence Rating</span>
                  <span className="font-mono text-text-muted text-[11px]">
                    {Math.round(confidence * 100)}% verified
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {confidenceOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setConfidence(opt.value)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer text-center ${
                        confidence === opt.value
                          ? 'bg-brand text-white border-brand shadow-xs'
                          : 'bg-surface-elevated text-text-muted hover:text-text-main border-border-base'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Effort Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor={effortInputId} className="font-semibold text-text-main flex items-center gap-1.5 cursor-pointer">
                    <span>Effort</span>
                    <span className="text-[10px] text-text-muted font-normal">
                      (Person-months required)
                    </span>
                  </label>
                  <span className="font-mono font-bold text-text-main text-sm">
                    {effort} mo
                  </span>
                </div>
                <input
                  id={effortInputId}
                  type="range"
                  min="0.5"
                  max="5.0"
                  step="0.5"
                  value={effort}
                  onChange={(e) => setEffort(Number(e.target.value))}
                  className="w-full accent-brand cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-text-muted font-mono">
                  <span>0.5 mo (Quick)</span>
                  <span>2.5 mo</span>
                  <span>5.0 mo (Major)</span>
                </div>
              </div>
            </div>

            {/* Calculated Output (Right Column, 5 cols) */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-surface-elevated/40 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                  Computed Output
                </span>

                {/* Score Number Display */}
                <div className="mt-4 p-5 rounded-2xl bg-surface border border-border-base text-center shadow-xs">
                  <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider block">
                    Calculated RICE Score
                  </span>
                  <div className="text-4xl sm:text-5xl font-black text-brand tracking-tight mt-1 font-mono">
                    {riceScore.toLocaleString()}
                  </div>
                  <div className="mt-3">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${currentTier.color}`}>
                      {currentTier.tier}
                    </span>
                  </div>
                </div>

                {/* Breakdown Details */}
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex items-start gap-2 text-text-main">
                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-text-main">{currentTier.label}</p>
                      <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">
                        {currentTier.recommendation}
                      </p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-surface border border-border-base text-[11px] text-text-muted font-mono">
                    ({reach} × {impact} × {confidence}) / {safeEffort} = {rawScore.toFixed(1)}
                  </div>
                </div>
              </div>

              {/* Direct Workspace Action */}
              <div className="pt-4 border-t border-border-base">
                <Link
                  to="/app/ws_001/prioritization"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-brand hover:bg-brand-hover rounded-xl shadow-xs transition-all cursor-pointer group"
                >
                  <span>Open Full Prioritization Matrix</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <p className="text-[10px] text-center text-text-muted mt-2">
                  Scores sync directly to 17-section PRDs and Roadmap planning
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InteractiveRiceCalculator;

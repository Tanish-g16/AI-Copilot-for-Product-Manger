import React from 'react';
import { Link } from 'react-router-dom';
import {
  UploadCloud,
  Sparkles,
  Sliders,
  FileCheck2,
  ArrowRight,
  GitBranch,
} from 'lucide-react';

export function WorkflowSection() {
  const steps = [
    {
      step: '01',
      title: 'Aggregate Raw Customer Feedback',
      subtitle: 'Support Queues & CSV Uploads',
      description:
        'Connect continuous streams of customer friction, bug reports, and feature requests into an isolated tenant workspace with automatic sentiment labeling.',
      icon: UploadCloud,
      route: '/app/ws_001/feedback',
      actionText: 'Inspect Feedback Stream',
    },
    {
      step: '02',
      title: 'Synthesize Verifiable Pain Points',
      subtitle: 'AI Clustering & Severity Weights',
      description:
        'Unsupervised theme clustering groups hundreds of scattered comments into distinct, ranked pain points with verbatim citations and customer revenue impact.',
      icon: Sparkles,
      route: '/app/ws_001/insights',
      actionText: 'View Insights Explorer',
    },
    {
      step: '03',
      title: 'Objective RICE Prioritization',
      subtitle: 'Calculate Impact & Sizing',
      description:
        'Eliminate executive HiPPO bias with transparent Reach × Impact × Confidence / Effort rankings backed by real customer numbers.',
      icon: Sliders,
      route: '/app/ws_001/prioritization',
      actionText: 'View RICE Matrix',
    },
    {
      step: '04',
      title: 'Generate Engineering-Ready PRDs',
      subtitle: '17-Section Specs & Gherkin Criteria',
      description:
        'Hand off comprehensive Product Requirement Documents and testable Given/When/Then user stories to engineering teams without endless meetings.',
      icon: FileCheck2,
      route: '/app/ws_001/prds',
      actionText: 'Explore PRD Studio',
    },
  ];

  return (
    <section id="workflow" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-subtle text-brand text-xs font-semibold">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Product Lifecycle Workflow</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            From Customer Voice to Shipped Code
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto">
            A continuous loop that connects user signals directly to sprint delivery.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="bg-surface rounded-2xl p-6 border border-border-base shadow-xs hover:border-brand/40 transition-all flex flex-col justify-between relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-brand/30 group-hover:text-brand font-mono transition-colors">
                      {item.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-surface-elevated text-brand flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-text-main group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-brand mt-0.5">
                    {item.subtitle}
                  </p>

                  <p className="text-xs text-text-muted mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-border-base">
                  <Link
                    to={item.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WorkflowSection;

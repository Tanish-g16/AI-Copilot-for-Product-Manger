import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquareQuote,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  Sliders,
  LayoutDashboard,
  ArrowRight,
  CheckCircle2,
  Layers,
} from 'lucide-react';

export function FeaturesGrid() {
  const features = [
    {
      icon: MessageSquareQuote,
      title: 'Customer Feedback Analysis',
      badge: 'Live in Mock Mode',
      badgeColor: 'text-success bg-success/15 border-success/30',
      description:
        'Aggregate customer reviews, support queue exports, and CSV uploads with full-text search and real-time sentiment classification.',
      route: '/app/ws_001/feedback',
      points: [
        'Multi-source ingestion and CSV batch import',
        'Positive, Neutral, and Negative sentiment classification',
        'Full-text search by customer, company, and quote keywords',
      ],
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Theme Extraction',
      badge: 'FastAPI Spec Aligned',
      badgeColor: 'text-brand bg-brand-subtle border-brand/30',
      description:
        'Extract recurring topics and friction patterns from high-volume customer feedback using unsupervised clustering models.',
      route: '/app/ws_001/insights',
      points: [
        'Automated theme extraction from unstructured comments',
        'Topic frequency counters and sentiment velocity',
        'LangChain clustering integration contract in docs/API_CONTRACT.md',
      ],
    },
    {
      icon: AlertTriangle,
      title: 'Pain Point Identification',
      badge: 'Live in Mock Mode',
      badgeColor: 'text-success bg-success/15 border-success/30',
      description:
        'Uncover critical customer friction points ranked by severity, revenue impact, and verifiable customer quote citations.',
      route: '/app/ws_001/insights',
      points: [
        'Ranked severity weighting from Critical (P0) to Low (P3)',
        'Verifiable customer quote evidence citations',
        'Direct link to related support tickets and affected modules',
      ],
    },
    {
      icon: Lightbulb,
      title: 'Feature Clustering',
      badge: 'Phase 3 Blueprint',
      badgeColor: 'text-info bg-info/15 border-info/30',
      description:
        'Aggregate scattered user requests and feature ideas into coherent, high-leverage product opportunities ready for evaluation.',
      route: '/app/ws_001/features',
      points: [
        'Consolidate multiple duplicate requests into unified opportunities',
        'Customer demand volume and mention tracking',
        'Direct pipeline handover into the RICE scoring matrix',
      ],
    },
    {
      icon: Sliders,
      title: 'RICE Feature Prioritization',
      badge: 'Live in Mock Mode',
      badgeColor: 'text-success bg-success/15 border-success/30',
      description:
        'Score and rank product initiatives with deterministic (Reach × Impact × Confidence) / Effort formulas and zero-effort validation.',
      route: '/app/ws_001/prioritization',
      points: [
        'Transparent mathematical calculation without subjective bias',
        'Automated priority tier grouping (Tier 1 P0 to Tier 4)',
        'Effort boundary safeguards preventing division-by-zero errors',
      ],
    },
    {
      icon: LayoutDashboard,
      title: 'Product Insights Dashboard',
      badge: 'Live in Mock Mode',
      badgeColor: 'text-success bg-success/15 border-success/30',
      description:
        'Executive product overview tracking feedback velocity, sentiment distribution, critical pain points, and sprint roadmap items.',
      route: '/app/ws_001/overview',
      points: [
        'Dynamic KPI metric cards with period-over-period comparisons',
        'Feedback volume area trends and sentiment donut charts',
        'Real-time activity audit stream of workspace operations',
      ],
    },
  ];

  return (
    <section id="features" className="py-20 bg-surface/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-subtle text-brand text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Core Product Capabilities</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            Built for Modern Product Decision-Making
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto">
            From raw customer sentiment to ranked engineering features, every step is transparent and backed by verifiable customer data.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="bg-surface rounded-2xl p-6 border border-border-base shadow-xs hover:shadow-md hover:border-brand/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-subtle text-brand flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${feature.badgeColor}`}>
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-text-main group-hover:text-brand transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-xs text-text-muted mt-2 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-border-base space-y-2">
                    {feature.points.map((pt) => (
                      <div key={pt} className="flex items-start gap-2 text-xs text-text-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-border-base/70">
                  <Link
                    to={feature.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline group-hover:translate-x-1 transition-transform"
                  >
                    <span>Inspect in workspace</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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

export default FeaturesGrid;

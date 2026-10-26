import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Can I explore the application right now without running the Python FastAPI backend?',
      answer:
        'Yes! The frontend features an interactive in-memory dual-mode architecture with localStorage persistence. You can create feedback, update tickets, adjust RICE priority parameters, and inspect telemetry dashboards immediately without starting any Python backend services.',
    },
    {
      question: 'How do I switch the frontend to connect to our live FastAPI backend?',
      answer:
        'In frontend/.env, simply set VITE_USE_MOCK_API=false and ensure VITE_API_BASE_URL points to your backend (default http://localhost:8000). The centralized Axios client (apiClient.js) will immediately dispatch real HTTP requests matching the contract in docs/API_CONTRACT.md.',
    },
    {
      question: 'How does the RICE prioritization formula prevent mathematical anomalies?',
      answer:
        'The formula calculates (Reach × Impact × Confidence) / Effort with built-in boundary validation. Effort is clamped to a minimum of 0.5 person-months to guarantee no division-by-zero errors or infinite score spikes.',
    },
    {
      question: 'What are the 17 sections generated in the AI PRD Studio?',
      answer:
        'The PRD architecture covers 17 standard industry sections: Overview, Problem Statement, User Personas, Goals & Non-Goals, Functional Requirements, Non-Functional Requirements, Technical Architecture, Dependencies, Security & Compliance, UX Flow, Edge Cases, Acceptance Criteria (Given/When/Then), Rollout Strategy, Feature Flags, KPIs & Telemetry, Open Questions, and Appendix with cited customer evidence.',
    },
    {
      question: 'Does the application support multi-tenant workspace isolation?',
      answer:
        'Yes. Each workspace (e.g. ws_001 NexusCloud, ws_002 PulseMetrics, ws_003 OmniPay) maintains strictly isolated feedback queues, support tickets, and telemetry datasets. Actions in one workspace never affect another workspace.',
    },
  ];

  return (
    <section id="faq" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-subtle text-brand text-xs font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl font-extrabold text-text-main tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-text-muted">
            Everything you need to know about frontend capabilities, mock mode, and FastAPI integration.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className="bg-surface rounded-xl border border-border-base overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-surface-elevated/40 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-text-main">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-text-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 text-xs text-text-muted leading-relaxed border-t border-border-base/50 animate-in fade-in duration-150">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqSection;

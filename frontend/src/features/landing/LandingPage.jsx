import React, { useEffect } from 'react';
import LandingNavbar from './components/LandingNavbar';
import HeroSection from './components/HeroSection';
import FeaturesGrid from './components/FeaturesGrid';
import InteractiveRiceCalculator from './components/InteractiveRiceCalculator';
import InteractivePreviewShowcase from './components/InteractivePreviewShowcase';
import WorkflowSection from './components/WorkflowSection';
import ArchitectureSection from './components/ArchitectureSection';
import FaqSection from './components/FaqSection';
import CtaBanner from './components/CtaBanner';
import LandingFooter from './components/LandingFooter';

export function LandingPage() {
  useEffect(() => {
    document.title = 'AI Product Manager Copilot — Turn Customer Feedback into High-Impact Roadmaps';
  }, []);

  const handleScrollToCalculator = () => {
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-app text-text-main flex flex-col selection:bg-brand selection:text-white">
      {/* 1. Sticky Glassmorphic Navbar */}
      <LandingNavbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 2. Hero Section */}
        <HeroSection onExploreClick={handleScrollToCalculator} />

        {/* 3. Core Capabilities Grid */}
        <FeaturesGrid />

        {/* 4. Interactive RICE Priority Simulator */}
        <InteractiveRiceCalculator />

        {/* 5. Product Tour / Dashboard Preview */}
        <InteractivePreviewShowcase />

        {/* 6. 4-Step Product Lifecycle Workflow */}
        <WorkflowSection />

        {/* 7. Transparent Architecture & Dual-Mode Overview */}
        <ArchitectureSection />

        {/* 8. Frequently Asked Questions */}
        <FaqSection />

        {/* 9. Primary Call to Action Banner */}
        <CtaBanner onScrollToCalculator={handleScrollToCalculator} />
      </main>

      {/* 10. Comprehensive SaaS Footer */}
      <LandingFooter />
    </div>
  );
}

export default LandingPage;

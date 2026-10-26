import React, { Suspense, lazy } from "react";
import {
  createBrowserRouter,
  Navigate,
  useParams,
  useLocation,
} from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import ModulePlaceholderPage from "../components/layout/ModulePlaceholderPage";

// Route-based code splitting for production performance
const LandingPage = lazy(() => import("../features/landing/LandingPage"));
const LoginPage = lazy(() => import("../features/auth/LoginPage"));
const DashboardPage = lazy(() => import("../features/dashboard/DashboardPage"));
const FeedbackPage = lazy(() => import("../features/feedback/FeedbackPage"));
const TicketsPage = lazy(() => import("../features/tickets/TicketsPage"));
const AnalyticsPage = lazy(() => import("../features/analytics/AnalyticsPage"));

const IntelligencePage = lazy(
  () => import("../features/intelligence/IntelligencePage"),
);

const DocumentsPage = lazy(() => import("../features/workspace/DocumentsPage"));
const CopilotPage = lazy(() => import("../features/workspace/CopilotPage"));

function WorkspacePage({ children }) {
  const { workspaceId } = useParams();
  const { pathname } = useLocation();
  return (
    <React.Fragment key={`${workspaceId}:${pathname}`}>
      {children}
    </React.Fragment>
  );
}

const RoadmapPage = lazy(() => import("../features/workspace/RoadmapPage"));
const ReportsPage = lazy(() => import("../features/workspace/ReportsPage"));
const PageLoader = () => (
  <div className="p-4 sm:p-6 space-y-4 animate-pulse min-w-0">
    <div className="h-8 w-48 bg-surface-elevated rounded-lg" />
    <div className="h-28 bg-surface-elevated rounded-xl" />
    <div className="h-64 bg-surface-elevated rounded-xl" />
  </div>
);

const withSuspense = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/app/ws_001/overview" replace />,
  },
  {
    path: "/app/:workspaceId",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="overview" replace />,
      },
      {
        path: "overview",
        element: withSuspense(DashboardPage),
      },
      {
        path: "feedback",
        element: withSuspense(FeedbackPage),
      },
      {
        path: "tickets",
        element: withSuspense(TicketsPage),
      },
      {
        path: "analytics",
        element: withSuspense(AnalyticsPage),
      },
      {
        path: "insights",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <IntelligencePage mode="insights" />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "features",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <IntelligencePage mode="features" />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "prioritization",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <IntelligencePage mode="prioritization" />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "prds",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <DocumentsPage kind="prds" />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "stories",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <DocumentsPage kind="stories" />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "roadmap",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <RoadmapPage />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "copilot",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <CopilotPage />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "reports",
        element: (
          <Suspense fallback={<PageLoader />}>
            <WorkspacePage>
              <ReportsPage />
            </WorkspacePage>
          </Suspense>
        ),
      },
      {
        path: "settings",
        element: (
          <ModulePlaceholderPage
            title="Workspace Settings"
            subtitle="Manage workspace profile, team members, role-based access, and FastAPI backend connectors."
            phase="Phase 2"
            endpoint="/api/v1/workspaces/{workspaceId}"
            features={[
              "Multi-tenant workspace name and plan configuration",
              "Team member invites and role assignment",
              "API endpoint connection health monitor",
            ]}
          />
        ),
      },
      {
        path: "profile",
        element: (
          <ModulePlaceholderPage
            title="User Profile"
            subtitle="Manage personal settings, notification preferences, and session tokens."
            phase="Phase 2"
            endpoint="/api/v1/auth/me"
            features={[
              "Product Manager credentials and role badge",
              "Theme and timezone preferences",
              "Active sessions and token manager",
            ]}
          />
        ),
      },
    ],
  },
  {
    path: "*",
    element: (
      <div className="min-h-screen bg-app flex flex-col items-center justify-center p-6 text-center space-y-4 text-text-main">
        <h1 className="text-6xl font-bold text-brand">404</h1>
        <h2 className="text-xl font-semibold">Page Not Found</h2>
        <p className="text-xs text-text-muted max-w-sm">
          The requested page does not exist or may have been moved.
        </p>
        <a
          href="/app/ws_001/overview"
          className="px-4 py-2 bg-brand text-white text-xs font-semibold rounded-lg hover:bg-brand-hover transition-colors"
        >
          Return to Product Overview
        </a>
      </div>
    ),
  },
]);

export default router;

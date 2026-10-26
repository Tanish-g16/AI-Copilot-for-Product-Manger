# Frontend Architecture & Design System

## 1. Architectural Philosophy

AI Product Manager Copilot is designed with the product design philosophy of **Linear, Notion, Stripe, and Vercel**:
* **High Information Density with Purpose:** Clean typography hierarchy, restrained accents, and scannable visual layout.
* **No Unnecessary Fluff:** Zero cartoonish graphics or neon gradients; every visual component reinforces customer understanding and PM decision-making.
* **Traceable Product Reasoning:** AI recommendations are presented alongside verifiable customer feedback mentions, severity ratings, and impact metrics.

---

## 2. Technology Stack & Design System

| Layer | Implementation | Notes |
|---|---|---|
| **Framework** | React 19 + Vite 8 | Fast HMR, optimized bundle splitting |
| **Styling** | Tailwind CSS v4 | CSS token variables with `@theme` mappings |
| **Typography** | Inter (Google Fonts) | Weights 400, 500, 600, 700 |
| **Icons** | Lucide React | Consistent 16px/18px stroke icons |
| **Charts** | Recharts | Responsive Area & Donut charts with theme-aware palettes |
| **Notifications** | Sonner | Stacked toast alerts |
| **Client State** | React Context + Custom Hooks | `useTheme()`, `useWorkspace()` |
| **Data Layer** | Centralized Service Layer + Dual Mode | Mock API adapter or Axios to FastAPI |

### 2.1 Color Tokens

```css
/* Light SaaS Theme (Default) */
--bg-app: #F8FAFC;
--bg-surface: #FFFFFF;
--bg-surface-elevated: #F1F5F9;
--text-primary: #17212B;
--text-secondary: #64748B;
--primary: #4254D8;
--primary-hover: #3445BD;
--primary-subtle: #EEF0FF;
--border-color: #E7ECF2;

/* Dark Theme */
--bg-app: #0B0F17;
--bg-surface: #121824;
--bg-surface-elevated: #1A2332;
--text-primary: #F1F5F9;
--text-secondary: #94A3B8;
--primary: #5364ED;
--border-color: #1E293B;
```

---

## 3. Directory Layout

```text
frontend/
├── src/
│   ├── app/                # Router, providers, root App
│   ├── components/
│   │   ├── ui/             # Atomic design components (Button, Card, Badge, Input, Dialog, etc.)
│   │   ├── layout/         # AppLayout, Sidebar, Header, WorkspaceSelector, GlobalSearchModal
│   │   └── charts/         # FeedbackTrendChart, SentimentDonutChart
│   ├── features/
│   │   └── dashboard/      # Phase 1: KpiMetricsGrid, TopPainPointsList, TopFeaturePriorities, ActivityFeed
│   ├── services/           # apiClient.js (Axios) & dashboardService.js
│   ├── mocks/              # mockData.js & mockApi.js
│   ├── context/            # ThemeContext, WorkspaceContext
│   ├── hooks/              # useTheme, useWorkspace
│   ├── utils/              # cn (clsx + tailwind-merge)
│   ├── index.css           # CSS design system & tokens
│   └── main.jsx            # Entry point
```

---

## 4. Dual-Mode Mock & FastAPI Architecture

The application is completely decoupled from the backend while remaining 100% prepared for seamless FastAPI connection:

```
[UI Components & Hooks]
           │
           ▼
[dashboardService.js]
           │
  ┌────────┴────────┐
  ▼                 ▼
VITE_USE_MOCK_API=true     VITE_USE_MOCK_API=false
  │                         │
[mockApi.js]            [apiClient.js (Axios)]
  │                         │
In-Memory / LocalStorage    Python FastAPI (port 8000)
```

To toggle modes, update `frontend/.env`:
* Development/Demo Mode: `VITE_USE_MOCK_API=true`
* Live Backend Mode: `VITE_USE_MOCK_API=false`

## Phase 3–5 implementation

The existing layout, design tokens, theme context and UI components are retained. New feature modules are lazy-loaded within the existing nested router:

| Path suffix | Implementation |
|---|---|
| insights, features, prioritization | `features/intelligence/IntelligencePage.jsx` |
| prds, stories | `features/workspace/DocumentsPage.jsx` |
| copilot | `features/workspace/CopilotPage.jsx` |
| roadmap | `features/workspace/RoadmapPage.jsx` |
| reports | `features/workspace/ReportsPage.jsx` |

`features/workspace/shared.jsx` supplies consistent forms, confirmations, collection loading/error state, export helpers and demo labeling. `services/productService.js` switches between Axios and localStorage. Domain modules contain pure RICE calculations, evidence grouping, deterministic generation, roadmap validation, timeline geometry and CSV parsing/export.

### Persistence and workspace lifecycle

The new schema key is `ai_pm_product_v1_{workspaceId}`. Features are seeded once from that workspace's existing feedback; other collections start empty. UUIDs are generated for new records. Saving validates relationships; corruption is reported rather than overwritten or replaced with another workspace's seeds. Existing Phase 2 feedback/ticket keys remain unchanged. Route workspace IDs are authoritative, the selector navigates to the matching URL, and workspace-keyed pages discard unsaved editor state on switching. Loading requests ignore stale responses after unmount. Demo data lasts until browser site storage is cleared; it is not cloud persistence or collaborative synchronization.

### Connected workflow

Feedback → themes/pain points → feature with evidence IDs → RICE/MoSCoW → PRD → user story and acceptance criteria. Features also feed roadmap schedules and milestone associations. Delivery state feeds report metrics and executive snapshots. Copilot context and global search use workspace records. The overview's feature/pain-point cards now reflect current data.

### Audit fixes within Phase 1–2

Real CSV upload replaces the sample-only upload behavior; the dashboard reuses the same importer. The workspace selector and URL are synchronized. Global search no longer shows static cross-workspace examples. Feedback UUIDs prevent timestamp collisions. Corrupted legacy storage surfaces an error. Dialogs receive accessible names, focus trapping, Escape handling and focus restoration. FastAPI validation arrays normalize to readable messages. These are targeted fixes, not a page redesign.

### Boundaries

AI is deterministic demo simulation. Category grouping does not claim semantic similarity. Impact/reach scores are estimates, not measured financial impact. Roadmap status is changed with keyboard-accessible selects; drag-and-drop is not required or implemented. PDF uses the browser print dialog. New forms validate required inputs, dates, scoring bounds and relationships; output is rendered as escaped text, never raw HTML. CSV exports neutralize formula-leading cells. Native storage is not suitable for secrets. Existing workspace/profile placeholders and mock auth remain outside the Phase 3–5 deliverable.

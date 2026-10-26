# AI Product Manager Copilot — Backend API Contract

**Version:** 3.0.0-phase5-frontend  
**Target Backend Framework:** Python FastAPI  
**Target Database:** MongoDB Atlas Cloud  
**Frontend Consumers:** ReactJS SaaS Workspace  

---

## 1. Overview & Architectural Conventions

This contract establishes the formal HTTP interface between the **ReactJS Frontend** and the **Python FastAPI Backend**.
The frontend is built to operate either against the mock adapter (`VITE_USE_MOCK_API=true`) or against the live FastAPI server (`VITE_USE_MOCK_API=false`).

### 1.1 Base URL
All API paths are prefixed by `/api/v1`.
- Production: `https://api.yourdomain.com/api/v1`
- Local Development: `http://localhost:8000/api/v1`

### 1.2 Authentication & Session Strategy
- **Mechanism:** HttpOnly Secure Session Cookie (`session_id`) or `Authorization: Bearer <JWT>` header.
- **CORS:** FastAPI CORS middleware must allow `http://localhost:5173` (Vite dev server) with `allow_credentials=True`.

### 1.3 Standard Error Format
All 4xx and 5xx responses conform to FastAPI's standard HTTPException schema:
```json
{
  "detail": "Descriptive human-readable error explanation",
  "error_code": "ERR_RESOURCE_NOT_FOUND",
  "timestamp": "2026-10-12T16:00:00Z"
}
```

---

## 2. Core Workspace & Overview Endpoints (Phase 1)

### 2.1 Get Workspaces
* **Method:** `GET`
* **Path:** `/api/v1/workspaces`
* **Purpose:** Returns all tenant workspaces accessible to the authenticated Product Manager.
* **Response (200 OK):**
```json
[
  {
    "id": "ws_001",
    "name": "Nexus Cloud SaaS",
    "slug": "nexus-cloud",
    "role": "Owner",
    "plan": "Enterprise",
    "activeUsers": "14,820",
    "feedbackCount": 1428,
    "activeRoadmapCount": 8,
    "iconColor": "#4254D8",
    "description": "B2B Workflow Automation & Analytics Suite"
  }
]
```

### 2.2 Get Dashboard Overview Analytics
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/analytics/overview`
* **Query Params:**
  * `date_range`: `last_7_days` | `last_30_days` | `last_90_days` | `year_to_date`
* **Response (200 OK):**
```json
{
  "workspace": { "id": "ws_001", "name": "Nexus Cloud SaaS" },
  "dateRange": "last_30_days",
  "kpis": {
    "totalFeedback": { "value": "1,428", "rawValue": 1428, "change": "+14.2%", "isPositiveTrend": true, "comparison": "vs last 30 days", "breakdown": "64% positive sentiment" },
    "criticalPainPoints": { "value": "6", "rawValue": 6, "change": "+2 new", "isPositiveTrend": false, "comparison": "detected this week", "breakdown": "2 High Severity alerts" },
    "featureOpportunities": { "value": "19", "rawValue": 19, "change": "+5 identified", "isPositiveTrend": true, "comparison": "from feedback clusters", "breakdown": "5 Ready for RICE scoring" },
    "activeRoadmapItems": { "value": "8", "rawValue": 8, "change": "On schedule", "isPositiveTrend": true, "comparison": "3 shipping in Q4", "breakdown": "87% engineering velocity" }
  },
  "feedbackTrends": [
    { "week": "W1 (Sep 01)", "total": 184, "positive": 114, "neutral": 45, "negative": 25 },
    { "week": "W2 (Sep 08)", "total": 210, "positive": 132, "neutral": 48, "negative": 30 }
  ],
  "sentimentBreakdown": [
    { "name": "Positive", "value": 914, "percentage": 64, "color": "#15966A" },
    { "name": "Neutral", "value": 300, "percentage": 21, "color": "#94A3B8" },
    { "name": "Negative", "value": 214, "percentage": 15, "color": "#DC4C4C" }
  ],
  "topPainPoints": [
    {
      "id": "pp_001",
      "rank": 1,
      "title": "Checkout Timeout & 3DS Authentication Failure",
      "severity": "Critical",
      "mentions": 184,
      "trend": "Increasing (+28%)",
      "evidence": "38% of checkout failure tickets report SMS 3DS verification timeout on Safari iOS.",
      "affectedFeature": "Payment Gateway Integration",
      "opportunityId": "feat_001",
      "opportunityTitle": "One-Click Checkout & Resilient Gateway"
    }
  ],
  "featurePriorities": [
    {
      "id": "feat_001",
      "title": "One-Click Checkout & Resilient Gateway",
      "category": "Monetization",
      "reach": 8500,
      "impact": 3.0,
      "confidence": 0.9,
      "effort": 2.0,
      "riceScore": 11475,
      "status": "PRD Ready",
      "priority": "P0 - Critical",
      "demandCount": 184
    }
  ],
  "recentActivity": [
    {
      "id": "act_001",
      "type": "ai_analysis",
      "title": "AI Feedback Analysis Completed",
      "description": "Processed 184 new tickets; detected spike in payment timeout themes.",
      "timestamp": "12 minutes ago",
      "badge": "AI Engine",
      "author": "LangChain Agent"
    }
  ]
}
```

---

## 3. Customer Feedback Endpoints (Phase 2)

### 3.1 List Customer Feedback
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback`
* **Query Params:**
  * `search` (string): Text query over customer name, email, company, content
  * `source` (string): `all` | `intercom` | `zendesk` | `slack` | `g2` | `app_store` | `csv`
  * `sentiment` (string): `all` | `positive` | `neutral` | `negative`
  * `category` (string): `all` | `ui_ux` | `performance` | `payments` | `auth_security` | `notifications` | `integrations`
  * `priority` (string): `all` | `critical` | `high` | `medium` | `low`
  * `status` (string): `all` | `open` | `in_review` | `resolved`
  * `sortBy` (string): `createdAt` | `priority` | `sentiment`
  * `sortOrder` (string): `asc` | `desc`
  * `page` (int, default: 1)
  * `pageSize` (int, default: 8)
* **Response (200 OK):**
```json
{
  "items": [
    {
      "id": "fb_101",
      "customerName": "Jane Doe",
      "customerEmail": "jane.doe@acme.com",
      "company": "Acme Enterprise",
      "content": "Payment failed during 3DS SMS prompt on Safari.",
      "source": "zendesk",
      "sentiment": "negative",
      "category": "payments",
      "priority": "high",
      "status": "open",
      "associatedTheme": "Checkout Timeout & 3DS Authentication Failure",
      "relatedFeature": "One-Click Checkout & Resilient Gateway",
      "aiAnalysisStatus": "analyzed",
      "createdAt": "2026-10-12T09:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 8,
    "total": 12,
    "totalPages": 2
  }
}
```

### 3.2 Get Feedback Aggregate Statistics
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback/stats`
* **Response (200 OK):**
```json
{
  "total": 12,
  "positive": 4,
  "negative": 5,
  "neutral": 3,
  "openCount": 6,
  "avgSentimentScore": "62%"
}
```

### 3.3 Create Manual Feedback Item
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback`
* **Request Body:**
```json
{
  "customerName": "Jane Doe",
  "customerEmail": "jane.doe@acme.com",
  "company": "Acme Enterprise",
  "content": "Detailed customer verbatim quote...",
  "source": "intercom",
  "category": "ui_ux",
  "sentiment": "neutral",
  "priority": "medium",
  "status": "open",
  "associatedTheme": "UI Navigation"
}
```
* **Response (201 Created):** Full created feedback object with auto-assigned `id` and `createdAt`.

### 3.4 Update Feedback Item
* **Method:** `PUT`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback/{feedback_id}`
* **Request Body:** Partial or complete feedback object fields to update.
* **Response (200 OK):** Updated feedback object.

### 3.5 Delete Feedback Item
* **Method:** `DELETE`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback/{feedback_id}`
* **Response (200 OK):** `{"success": true}`

### 3.6 Batch Ingest Parsed Feedback (CSV / API Integration)
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback/batch`
* **Request Body:** Array of parsed feedback items.
* **Response (201 Created):**
```json
{
  "success": true,
  "count": 25,
  "items": [...]
}
```

### 3.7 Multipart CSV Upload Endpoint (Optional Backend Alternative)
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/feedback/upload`
* **Content-Type:** `multipart/form-data`
* **Form Fields:** `file` (binary CSV), `source` (`csv` | `zendesk` | `intercom`)
* **Response (200 OK):**
```json
{
  "importedCount": 25,
  "detectedColumns": ["customer_name", "feedback_text", "source", "timestamp"],
  "jobId": "job_ingest_981",
  "status": "completed"
}
```

---

## 4. Support Tickets Endpoints (Phase 2)

### 4.1 List Support Tickets
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/tickets`
* **Query Params:**
  * `search` (string): Text query over title, customer, company, id
  * `status` (string): `all` | `open` | `in_progress` | `waiting` | `resolved`
  * `severity` (string): `all` | `critical` | `high` | `medium` | `low`
  * `category` (string): `all` | `payments` | `performance` | `auth_security` | `integrations` | `notifications` | `general`
  * `assignee` (string): `all` | engineer name
  * `sortBy` (string): `createdAt` | `severity`
  * `sortOrder` (string): `asc` | `desc`
  * `page` (int, default: 1)
  * `pageSize` (int, default: 8)
* **Response (200 OK):**
```json
{
  "items": [
    {
      "id": "TCK-1041",
      "title": "3DS SMS verification timeout on Safari iOS checkout",
      "customer": "Jane Doe",
      "customerEmail": "jane.doe@acme.com",
      "company": "Acme Enterprise",
      "category": "payments",
      "severity": "critical",
      "status": "in_progress",
      "assignee": "Alex Morgan",
      "priority": "P0 - Urgent",
      "description": "Multiple users reporting checkout timeout during Stripe 3D-Secure modal SMS validation on mobile Safari.",
      "linkedFeedbackId": "fb_101",
      "createdAt": "2026-10-12T09:35:00Z",
      "updatedAt": "2026-10-12T11:20:00Z",
      "slaDue": "4 hours remaining"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 8,
    "total": 8,
    "totalPages": 1
  }
}
```

### 4.2 Get Ticket Aggregate Statistics
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/tickets/stats`
* **Response (200 OK):**
```json
{
  "total": 8,
  "open": 3,
  "inProgress": 3,
  "critical": 1,
  "high": 3,
  "urgentCount": 4,
  "resolved": 1,
  "avgResponseTime": "2.4 hrs",
  "resolvedThisWeek": 14
}
```

### 4.3 Create Support Ticket
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/tickets`
* **Request Body:**
```json
{
  "title": "Incident summary",
  "customer": "Customer Name",
  "customerEmail": "user@domain.com",
  "company": "Account Name",
  "category": "payments",
  "severity": "high",
  "priority": "P1 - High",
  "status": "open",
  "assignee": "Sarah Chen",
  "description": "Reproduction details..."
}
```
* **Response (201 Created):** Full created ticket object.

### 4.4 Update Support Ticket
* **Method:** `PUT`
* **Path:** `/api/v1/workspaces/{workspace_id}/tickets/{ticket_id}`
* **Request Body:** Partial or complete ticket fields (`status`, `assignee`, etc.).
* **Response (200 OK):** Updated ticket object.

### 4.5 Delete Support Ticket
* **Method:** `DELETE`
* **Path:** `/api/v1/workspaces/{workspace_id}/tickets/{ticket_id}`
* **Response (200 OK):** `{"success": true}`

---

## 5. Product Analytics Telemetry Endpoints (Phase 2)

### 5.1 Get Product Analytics Dashboard Data
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/analytics/dashboard`
* **Query Params:**
  * `date_range` (string): `last_7_days` | `last_30_days` | `last_90_days` | `year_to_date`
* **Response (200 OK):**
```json
{
  "workspaceId": "ws_001",
  "dateRange": "last_30_days",
  "kpis": {
    "activeUsers": { "value": "14,820", "change": "+12.4%", "isPositive": true, "period": "vs last 30d" },
    "retentionRate": { "value": "78.4%", "change": "+3.1%", "isPositive": true, "period": "30-day cohort" },
    "churnRate": { "value": "1.8%", "change": "-0.4%", "isPositive": true, "period": "monthly revenue churn" },
    "featureAdoption": { "value": "62.7%", "change": "+8.5%", "isPositive": true, "period": "core AI features" },
    "conversionRate": { "value": "6.4%", "change": "+1.2%", "isPositive": true, "period": "trial to enterprise paid" },
    "avgSessionDuration": { "value": "18m 42s", "change": "+2m 10s", "isPositive": true, "period": "per active PM" }
  },
  "userGrowth": [
    { "date": "Sep 12", "dau": 11200, "mau": 82000, "newUsers": 420 },
    { "date": "Sep 17", "dau": 11800, "mau": 86400, "newUsers": 480 },
    { "date": "Sep 22", "dau": 12450, "mau": 91200, "newUsers": 510 },
    { "date": "Sep 27", "dau": 13100, "mau": 98500, "newUsers": 580 },
    { "date": "Oct 02", "dau": 13900, "mau": 108200, "newUsers": 640 },
    { "date": "Oct 07", "dau": 14350, "mau": 117000, "newUsers": 690 },
    { "date": "Oct 12", "dau": 14820, "mau": 124300, "newUsers": 720 }
  ],
  "retentionCohorts": [
    { "cohort": "May 2026", "day1": 100, "day7": 74, "day14": 62, "day30": 55, "day60": 49, "day90": 46 },
    { "cohort": "Jun 2026", "day1": 100, "day7": 76, "day14": 65, "day30": 58, "day60": 52, "day90": 48 },
    { "cohort": "Jul 2026", "day1": 100, "day7": 79, "day14": 69, "day30": 62, "day60": 56, "day90": null },
    { "cohort": "Aug 2026", "day1": 100, "day7": 82, "day14": 72, "day30": 66, "day60": null, "day90": null },
    { "cohort": "Sep 2026", "day1": 100, "day7": 85, "day14": 76, "day30": 71, "day60": null, "day90": null },
    { "cohort": "Oct 2026", "day1": 100, "day7": 88, "day14": null, "day30": null, "day60": null, "day90": null }
  ],
  "featureAdoptions": [
    { "name": "AI PRD Studio", "adoptionRate": 84, "activeUsers": 12450, "category": "AI Delivery" },
    { "name": "Feature Prioritization (RICE)", "adoptionRate": 72, "activeUsers": 10670, "category": "Strategy" },
    { "name": "Customer Feedback Hub", "adoptionRate": 68, "activeUsers": 10077, "category": "Discovery" },
    { "name": "Product Roadmap Planning", "adoptionRate": 59, "activeUsers": 8740, "category": "Delivery" },
    { "name": "AI Copilot Chat Assistant", "adoptionRate": 52, "activeUsers": 7700, "category": "AI Copilot" },
    { "name": "Support Tickets Sync", "adoptionRate": 41, "activeUsers": 6070, "category": "Integration" }
  ],
  "conversionFunnel": [
    { "stage": "1. Landing / Signup", "count": 18500, "percentage": 100, "dropoff": "0%" },
    { "stage": "2. Workspace Created", "count": 14200, "percentage": 76.8, "dropoff": "-23.2%" },
    { "stage": "3. First Feedback Ingested", "count": 9800, "percentage": 53.0, "dropoff": "-23.8%" },
    { "stage": "4. PRD or Feature Generated", "count": 6400, "percentage": 34.6, "dropoff": "-18.4%" },
    { "stage": "5. Paid Enterprise Activated", "count": 1184, "percentage": 6.4, "dropoff": "-28.2%" }
  ],
  "churnBreakdown": [
    { "plan": "Starter", "churnRate": 3.2, "count": 28, "revenueLost": "$1,372" },
    { "plan": "Pro", "churnRate": 1.6, "count": 14, "revenueLost": "$2,786" },
    { "plan": "Enterprise", "churnRate": 0.8, "count": 2, "revenueLost": "$3,800" }
  ]
}
```

---

## 6. Earlier backend design notes (superseded for new frontend consumers)

The endpoint examples in sections 6–7 are retained as historical team proposals. Use the Phase 3–5 contract below for the implemented frontend.

### AI Insights & LangChain Orchestration

### 6.1 Trigger AI Feedback Clustering
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/insights/analyze`
* **Request Body:**
```json
{
  "sources": ["csv", "zendesk", "intercom"],
  "dateRange": "last_30_days",
  "llmProvider": "groq"
}
```
* **Response (200 OK / 202 Accepted):**
```json
{
  "status": "completed",
  "analyzedCount": 184,
  "newPainPointsDetected": 2,
  "newThemes": ["Payment 3DS Gateway", "Export Metadata Pipeline"],
  "timestamp": "2026-10-12T16:05:00Z"
}
```

---

## 7. Earlier RICE/PRD proposals (see current contract below)

### 7.1 List Prioritized Features
* **Method:** `GET`
* **Path:** `/api/v1/workspaces/{workspace_id}/prioritization`
* **Response:** Array of feature items with `reach`, `impact`, `confidence`, `effort`, `riceScore`.

### 7.2 Generate PRD
* **Method:** `POST`
* **Path:** `/api/v1/workspaces/{workspace_id}/prds/generate`
* **Request Body:**
```json
{
  "featureId": "feat_001",
  "targetUsers": "Enterprise Checkout Customers",
  "businessObjective": "Reduce cart drop-off rate by 22%",
  "constraints": "Must support Stripe 3DS2 and Apple Pay fallback"
}
```
* **Response:** Full 17-section generated PRD document schema with editable sections.

---

## Phase 3–5 frontend contract (proposed, authoritative for new service)

The additions below describe **implemented frontend consumers**, not implemented backend endpoints. All requests use Axios `apiClient` with JSON, a 15-second timeout and `withCredentials`. The base environment variable is the origin WITHOUT `/api/v1`. Existing Phase 1–2 endpoint shapes above remain unchanged.

Let `W = /api/v1/workspaces/{workspaceId}`. Workspace and record path segments are encoded. The backend must authorize every workspace and record; frontend storage scoping is not a security boundary.

| Method | Path | Request | Successful response |
|---|---|---|---|
| GET | `W/features`, `W/prds`, `W/stories`, `W/conversations`, `W/roadmap`, `W/milestones`, `W/reports` | none | `{ "items": [record] }` |
| POST | same collection paths | record without ID | saved record with `id`, `updatedAt` |
| PUT | same paths + `/{id}` | full edited record | saved record |
| DELETE | same paths + `/{id}` | none | 204 or JSON acknowledgment |
| GET | `W/insights` | none | `{ "items": [theme] }` |
| POST | `W/prds/generate` | `{featureId, goal}` | unsaved PRD record |
| POST | `W/stories/generate` | `{featureId, prdId?, persona, outcome}` | unsaved story record |
| POST | `W/copilot/generate` | `{prompt, context}` | assistant message with sources |
| POST | `W/roadmap/generate` | `{}` | `{simulated, items:[{featureId,title,reason}]}` |
| POST | `W/reports/generate` | `{title}` | unsaved report snapshot |

Generation and saving are deliberately separate: generated PRDs, stories, reports and messages are persisted through POST/PUT collection calls. Chat is single-response JSON; SSE/token streaming is not implemented. `context` is one of `features`, `prds`, `stories`, `roadmap`. Pagination for these collections is a future extension; the implemented consumer expects all items. The original `/copilot/chat` placeholder is superseded by `/copilot/generate` for this implementation.

### Record fields

- **Feature:** `id`, `title`, `description`, `category`, `evidenceIds:string[]`, `reach:number`, `impact:number`, `confidence:number` (0–100 percentage), `effort:number` (>0 person-months), `moscow` (`Must|Should|Could|Won’t`), `status`, `updatedAt`. RICE = reach × impact × (confidence/100) ÷ effort. UI rounds to 2 decimals. Demand is the linked feedback count; clustering groups by category.
- **Theme:** `id`, `title`, `category`, `evidence:Feedback[]`, `negative:number`, `severity`. Evidence uses existing feedback records. The demo grouping uses existing theme/category metadata, not a semantic embedding model.
- **PRD:** `id`, `title`, `featureId`, `goal`, `simulated:boolean`, `sections:[{title,body}]`, `updatedAt`. 17 sections are provided in `src/domain/simulation.js`.
- **Story:** `id`, `title`, `featureId`, `prdId` (empty or matching feature's PRD ID), `body`, `criteria:[{text,done:boolean}]`, `simulated`, `updatedAt`.
- **Conversation:** `id`, `title`, `context`, `messages:[{role,content,simulated?,sources?:[{id,title,module}]}]`, `updatedAt`. Roles: user or assistant. Source module must be a known route. Conversation history is sent by saving the full conversation; generation currently uses prompt + selected context only.
- **Roadmap:** `id`, `featureId`, `title`, `owner`, `start`, `end` (YYYY-MM-DD, end >= start), `status` (`Planned|In Progress|In Review|Released`), `milestoneId` (empty or same-workspace milestone), `updatedAt`. One roadmap record per feature.
- **Milestone:** `id`, `title`, `date` (YYYY-MM-DD), `description`, `updatedAt`.
- **Report:** `id`, `title`, `body` (Markdown text), `counts:{features,prds,stories,roadmap,released}`, `simulated`, `updatedAt`. Snapshot values never change when later records change.

### Errors, relationships and safety

Use 401/403 for authorization, 404 for missing records, 409 for duplicate roadmap or linked deletion conflicts, 422 for validation. `detail` may be a string or FastAPI validation array; the client normalizes both into readable text. Never silently fall back to mock data after real API failure. Enforce numeric/date/schema validation, workspace ownership and relationship rules on the server. Block deleting a feature referenced by PRDs/stories/roadmap, a PRD referenced by stories, or a milestone referenced by roadmap items.

CSV import remains `POST W/feedback/import` with `{items:[Feedback]}`. The browser reads actual CSV files (max 5 MB / 10,000 rows), supports aliases `customer_name`, `customer_email`, `feedback`, `created_at`, `associated_theme`, and requires nonempty `content`. Quoted commas/newlines/escaped quotes are supported. XLSX is not supported. Existing source/category enums require agreement with backend validation.

Cookie auth is preferred; the legacy optional bearer token adapter remains. Secure, HttpOnly cookies, exact CORS origins, CSRF mitigation, role checks, rate limiting and audit logging belong to the backend. No model-provider secrets may be returned to the browser.

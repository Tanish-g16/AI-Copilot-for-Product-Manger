# Frontend delivery map — Phases 3–5

All paths below use `/app/{workspaceId}/` as their prefix. The existing Phase 1–2 design and page implementations remain, with targeted audit fixes documented in `FRONTEND_ARCHITECTURE.md`.

| Phase | Requested module | Delivered interface and behavior |
|---|---|---|
| 3 | AI Customer Insights | `insights`: simulated grouping of the workspace's real mock-feedback records |
| 3 | Feedback Theme Extraction Results | Themes view with mention counts, severity and expandable evidence |
| 3 | Customer Pain Point Explorer | Pain points view filters to negative customer evidence |
| 3 | Feature Request Management | `features`: create, edit, search, filter, confirmed delete, linked evidence |
| 3 | Feature Aggregation and Clustering UI | Category cluster cards with grouped requests; no semantic model invoked |
| 3 | RICE Prioritization | Live scoring on saved reach/impact/confidence/effort; ranked table and validation |
| 3 | MoSCoW Prioritization | Four priority columns with editable classification and filtering |
| 3 | Value vs Effort Matrix | Scatter plot with effort/impact reference lines and feature tooltips |
| 3 | Impact Analysis Dashboard | Negative-feedback counts and estimated feature reach charts |
| 4 | PRD Studio | `prds`: saved document list, search, selection and deletion |
| 4 | PRD Generation Interface | Source feature and goal inputs; deterministic, labeled 17-section generation |
| 4 | PRD Editor | Editable title and all sections with persistence |
| 4 | PRD Preview and Export | Text/Markdown preview, Markdown download, browser Print/PDF |
| 4 | User Story Generator | `stories`: feature, optional matching PRD, persona and desired outcome |
| 4 | Acceptance Criteria Management | Add/edit/remove criteria, completion checkboxes and saved changes |
| 4 | AI Product Copilot Chat Interface | `copilot`: prompt composition, suggestions and explicit simulation label |
| 4 | Conversation History | New conversations, saved message history, selection and deletion |
| 4 | Chat Context Selection | Features, PRDs, stories and roadmap contexts |
| 4 | AI Response Viewer | Escaped multiline responses with source links to the relevant module |
| 5 | Product Roadmap Dashboard | `roadmap`: search, status filter, scheduling and export |
| 5 | Timeline Visualization | Date-based bars with feature title, delivery state and editable schedules |
| 5 | Kanban Roadmap Board | Four status columns; accessible status selectors move cards |
| 5 | Roadmap List View | Editable delivery cards with owners, dates and milestones |
| 5 | Milestone Management | Create/edit/delete milestones and see associated item counts |
| 5 | Feature-to-Roadmap Integration | Same-workspace feature selection, one schedule per feature, linked deletion guards |
| 5 | AI Roadmap Recommendation UI | Simulated RICE-ranked candidates; review before scheduling |
| 5 | Reporting Dashboard | `reports`: live feature, schedule and release counts; status chart |
| 5 | Executive Summary Reports | Saved point-in-time narrative and metric snapshots |
| 5 | Report Export Functionality | Markdown, formula-safe CSV and browser Print/PDF |

## Handoff boundaries

- No Python, database, LangChain or provider functionality was added.
- All generated AI content remains simulated until the backend team implements the documented HTTP contract.
- New modules use persistent browser storage in mock mode, not shared cloud storage.
- GitHub access restored on 13 October 2026; delivery prepared on `frontend/phase-3-5`, preserving the initial repository commit.
- Existing workspace settings/profile placeholders and mock session behavior are retained from Phase 1–2 and are not represented as production account management.

# FastAPI Backend Integration Guide

This guide is for the **Python FastAPI**, **MongoDB Atlas**, and **LangChain** backend teammates connecting their services to the ReactJS frontend.

---

## 1. Quick Setup for Backend Developers

### 1.1 Run the Frontend Locally
```bash
cd frontend
npm install
npm run dev
```
The React development server runs on `http://localhost:5173`.

### 1.2 Switch from Mock Mode to Real FastAPI
In `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_USE_MOCK_API=false
```
Save the file. Vite automatically reloads. All requests will now be dispatched directly to your FastAPI server at `http://localhost:8000/api/v1/...`.

---

## 2. FastAPI Configuration Requirements

### 2.1 Enable CORS Middleware
Ensure your FastAPI `main.py` permits requests from the Vite frontend with credentials enabled:

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AI Product Manager Copilot API", version="1.0.0")

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 2.2 First Endpoints to Implement (Phase 1 Alignment)
To populate the Product Overview dashboard with real data, implement:
1. `GET /api/v1/workspaces` — Returns list of user's active workspaces.
2. `GET /api/v1/workspaces/{workspace_id}/analytics/overview` — Returns KPI counts, feedback trends, sentiment breakdown, pain points, and RICE feature rankings.
3. `POST /api/v1/workspaces/{workspace_id}/insights/analyze` — Initiates background LangChain clustering job.

Schemas for these endpoints are fully specified in [API_CONTRACT.md](./API_CONTRACT.md).

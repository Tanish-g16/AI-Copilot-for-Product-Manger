# AI Product Manager Copilot — frontend

React, Vite, JavaScript, Tailwind CSS, Axios and Recharts. The frontend includes Phases 1–5 with deterministic mock workflows for all new AI interfaces.

```bash
npm ci
npm run dev
```

Use Node 22.12+; Node 24 was used for verification. Mock mode is enabled by default. See `.env.example` for the API origin and mode switch; never add private credentials to a Vite environment variable.

```bash
npm test
npm run build
npm run lint
npx playwright install chromium
npm run test:browser
npm run test:api-browser
```

The browser suites start their own Vite servers on ports 5180 and 5181. Tests use fresh browser contexts and do not touch your existing browser storage. `CHROME_PATH` and `CHROME_ARGS` are optional for custom Chromium installations. `RESULTS_FILE` optionally saves the workflow results as JSON.

Refer to `../docs/PHASE_COMPLETION.md`, `../docs/API_CONTRACT.md`, `../docs/FRONTEND_ARCHITECTURE.md` and `../docs/TEST_REPORT.md` for scope, integration and verification details.

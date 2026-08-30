# BusinessIntelligence.ai

BusinessIntelligence.ai is a governed, enterprise-grade AI decision
intelligence platform. It connects KPI movements, analytical drivers,
evidence provenance, statistical confidence calibration, and role-authorized
interventions in one unified decision workflow. The platform is architected
around a non-negotiable core principle: the Large Language Model is downstream
of quantitative truth. All metric calculations, multi-factor Laspeyres and
Paasche decompositions, anomaly detections, and security access policies are
executed deterministically by SQL and statistical engines.


## Table of contents

- Requirements
- Recommended modules
- Installation
- Configuration
- Troubleshooting & FAQ
- Maintainers


## Requirements

This project requires the following environments and software packages:

- Python 3.10 or higher
- Node.js 18.0.0 or higher with npm
- SQLite 3 (included with Python) or PostgreSQL 14+ for production data stores
- Modern web browser with ECMAScript 2022 support (Chrome, Firefox, Edge, Safari)

Backend Python package requirements (managed via `requirements.txt`):

- `fastapi` (>= 0.110.0): Asynchronous REST API framework
- `uvicorn` (>= 0.28.0): High-performance ASGI web server
- `pydantic` (>= 2.6.0): Runtime data contract and schema validation
- `sqlalchemy` (>= 2.0.0): Database ORM and SQL abstraction layer
- `pandas` (>= 2.2.0): Tabular data transformation and time-series aggregation
- `numpy` (>= 1.26.0): Numerical arrays and linear algebra operations
- `scipy` (>= 1.12.0): Statistical anomaly scoring and distribution modeling
- `google-genai` (>= 0.1.0): Official Google GenAI SDK for Gemini synthesis
- `pytest` (>= 8.0.0): Automated test runner and assertion library

Frontend Node package requirements (managed via `package.json`):

- `react` (>= 18.3.0) and `react-dom`: Declarative UI component engine
- `typescript` (>= 5.5.0): Static type safety and contract adherence
- `vite` (>= 5.4.0): Fast frontend bundler and local development server
- `tailwindcss` (>= 3.4.0): Utility-first styling engine with design tokens
- `lucide-react`: Lightweight SVG icon library


## Recommended modules

The following optional modules and services enhance the platform:

- [Google Gemini API Key](https://ai.google.dev/): When configured, provides
  dynamic persona-adapted narrative briefings through Gemini 3.7. If omitted,
  the built-in deterministic offline fallback engine generates verified
  briefings without external API dependencies.
- [PostgreSQL](https://www.postgresql.org/): Recommended for high-concurrency
  enterprise workloads and distributed deployments.
- [Pytest Coverage](https://pytest-cov.readthedocs.io/): Recommended for
  generating test coverage reports across the analytical service layer.


## Installation

1. Clone the repository to your local workspace:

    ```bash
    git clone https://github.com/your-org/BusinessIntelligence.ai.git
    cd BusinessIntelligence.ai
    ```

1. Set up the Python virtual environment and install backend dependencies:

    ```bash
    cd backend
    python -m venv venv
    # On Windows:
    .\venv\Scripts\activate
    # On Linux / macOS:
    source venv/bin/activate

    pip install -r requirements.txt
    ```

1. Set up the frontend Node dependencies:

    ```bash
    cd ../frontend
    npm install
    ```

1. Initialize and seed the database with synthetic telemetry:

    ```bash
    cd ..
    python backend/run_backend.py
    ```

    The backend server will automatically initialize SQLite tables, seed
    90 days of multi-source telemetry across Sales, Marketing, and Warehouse
    WMS feeds, and start listening on `http://localhost:8000`.

1. In a separate terminal, start the frontend Vite development server:

    ```bash
    cd frontend
    npm run dev
    ```

    The frontend application will start and be accessible at
    `http://localhost:3000`.


## Configuration

1. Configure environment variables (optional):

    Create a `.env` file in the project root or set environment variables in
    your shell:

    ```env
    # Optional: Google Gemini API key for dynamic narrative generation
    GEMINI_API_KEY=your_gemini_api_key_here

    # Database connection string (defaults to local SQLite database)
    DATABASE_URL=sqlite:///./business_intelligence.db

    # API server host and port settings
    BACKEND_HOST=0.0.0.0
    BACKEND_PORT=8000
    FRONTEND_PORT=3000
    ```

1. Configure Role-Based Access Control (RBAC):

    The system includes three pre-configured enterprise personas with
    server-side permission boundaries:

    - **CEO (Eleanor Vance)**: Unrestricted access across top-line revenue,
      marketing spend, logistics, action execution, and audit trail.
    - **Marketing Manager (Marcus Chen)**: Authorized for customer acquisition,
      conversion metrics, and promo levers. Restricted from internal warehouse
      cost ledgers (HTTP 403 Forbidden).
    - **Operations Manager (Sarah Jenkins)**: Authorized for inventory levels,
      warehouse fulfillment, and stock transfers. Restricted from marketing
      campaign budget reallocations.

1. Configure KPI semantic contracts and SLA thresholds:

    Semantic contracts are defined in `backend/app/services/semantic_layer.py`.
    Adjust materiality thresholds (default: 5.0% or Z > 2.0σ) and source SLA
    cadences (Sales: 15m, WMS: 30m, Marketing: 120m) as required by your data
    pipeline.


## Troubleshooting & FAQ

### Troubleshooting

If you encounter issues during installation or execution, check the following:

- **Port 8000 or 3000 already in use**:
  Check for active processes using `Get-NetTCPConnection -LocalPort 8000` on
  Windows or `lsof -i :8000` on Linux/macOS, and terminate lingering processes.
- **Backend module import errors (`ModuleNotFoundError: No module named 'app'`)**:
  Ensure your `PYTHONPATH` includes the `backend` directory:
  `$env:PYTHONPATH="backend"` on Windows PowerShell or
  `export PYTHONPATH=backend` on Linux/macOS.
- **Frontend blank screen or Vite compilation issues**:
  Run `npm run build` in the `frontend/` directory to inspect TypeScript
  diagnostic logs. Clear cached modules by deleting `frontend/dist` and
  restarting the Vite dev server with `npm run dev`.
- **Database lock or migration issues**:
  Delete the local `business_intelligence.db` file and restart the backend to
  trigger a fresh schema migration and seeding run.


### FAQ

**Q: Does the platform hallucinate or invent numbers if Gemini is offline?**

**A:** No. Quantitative numbers are 100% computed by deterministic SQL and
statistical engines. When the Gemini API is unavailable or unconfigured, the
system activates its built-in offline fallback engine, which outputs verified
narratives generated directly from pre-computed structured evidence.

**Q: How does the system handle degraded or contradictory telemetry?**

**A:** In Scenario B, when inter-source signals contradict (e.g., Sales orders
diverge from Warehouse WMS shipments) or marketing data exceeds freshness
SLAs, confidence falls below 50%. The system executes a principled abstention
guardrail, displaying *"System Abstained: Cannot Determine Root Cause
Reliably"* along with an actionable data remediation checklist.

**Q: How do I run the automated verification test suite?**

**A:** Run the comprehensive test suite and scenario verification scripts:

```bash
# Run all 45 backend unit and integration tests:
python -m pytest backend

# Verify all 5 Golden Demo competition scenarios end-to-end:
python scripts/verify_scenarios.py
```

**Q: How can I switch between executive personas?**

**A:** Use the Persona dropdown in the top navigation bar. Switching personas
visibly adapts strategic implications, highlighted levers, and permissions,
while preserving underlying quantitative telemetry, timestamps, and evidence.


## Maintainers

- **BusinessIntelligence.ai Core Team**
  - Architecture & Analytics Engine: [Rohit](https://github.com/rohit)
  - Issue Queue & Bug Reports:
    [Project Issue Tracker](https://github.com/your-org/BusinessIntelligence.ai/issues)

# LLM BOUNDARY & GOVERNANCE SPECIFICATION
## BusinessIntelligence.ai — Deterministic Truth vs AI Synthesis

---

## 1. Core Principle

> **THE LLM IS NOT THE SOURCE OF QUANTITATIVE TRUTH.**

The architectural separation between deterministic analytical computation and generative language synthesis is strictly enforced. The LLM is prohibited from calculating metrics, estimating drivers, inventing confidence scores, or evaluating access rights.

---

## 2. Functional Demarcation

| Responsibility | Executed By | Technology / Method | Rationale |
|---|---|---|---|
| **KPI Calculation** | Non-LLM / Deterministic | SQL & SQLAlchemy | Absolute precision; zero tolerance for mathematical variance. |
| **Materiality Evaluation** | Non-LLM / Deterministic | Business Logic & Thresholds | Fixed enterprise governance policy (&plusmn;5%). |
| **Anomaly Detection** | Non-LLM / Deterministic | SciPy / NumPy ($Z \ge 2.0$) | Rigorous statistical baseline calculation. |
| **Contribution Decomposition** | Non-LLM / Deterministic | Laspeyres & Paasche Decomposition | Mathematical reconciliation requirement ($\sum \Delta = \text{Total}$). |
| **Confidence Scoring** | Non-LLM / Deterministic | 4-Factor Weighted Model | Explainable, reproducible uncertainty quantification. |
| **Contradiction Detection** | Non-LLM / Deterministic | Cross-Source Rule Evaluation | Prevents hallucinated consensus across conflicting feeds. |
| **Abstention Decision** | Non-LLM / Deterministic | Threshold Policy ($C < 50\%$) | Non-overridable refusal to overclaim. |
| **Access Control (RBAC)** | Non-LLM / Deterministic | FastAPI Middleware | Server-side security; cannot be bypassed by prompt injection. |
| **Decision Rights Eligibility** | Non-LLM / Deterministic | Governed Lever Matrix | Prevents unauthorized operational actions. |
| **Token & Cost Accounting** | Non-LLM / Deterministic | Runtime Telemetry Tracker | Verifiable financial metering. |
| **Persona Narrative Synthesis** | Generative AI | Google Gemini 3.7 Flash | Contextualization, tone adaptation, executive briefing. |
| **Offline Fallback Briefing** | Non-LLM / Deterministic | Deterministic Fallback Engine | Guarantees 100% availability without external API dependency. |

---

## 3. Strict Guardrails for Gemini AI

1. **Structured Input Only**: The LLM receives pre-computed structured JSON payloads containing verified numbers, drivers, and evidence items. Raw database tables are never passed to the LLM.
2. **Strict Output Schema**: Responses must adhere to Pydantic-validated JSON schemas.
3. **No Metric Overrides**: The LLM cannot alter calculated percentages, drivers, or confidence levels.
4. **Abstention Enforcement**: If the analytical engine signals `is_abstained: true`, the LLM is constrained to explain the data gap and cannot guess a root cause.
5. **Data Redaction**: Sensitive columns redacted by server-side RBAC are omitted before payload construction.

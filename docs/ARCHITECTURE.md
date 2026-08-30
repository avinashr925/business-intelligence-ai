# SYSTEM ARCHITECTURE SPECIFICATION
## BusinessIntelligence.ai — Governed KPI Intelligence Engine

---

## 1. Architectural Philosophy

The fundamental design principle of BusinessIntelligence.ai is:
> **The LLM is NOT the source of quantitative truth.**

All data ingestion, grain reconciliation, KPI mathematical calculations, anomaly detection, contribution decompositions, driver rankings, confidence scorings, contradiction penalties, and role-based permissions are computed **deterministically** by non-LLM Python and SQL engines. 

Google Gemini 3.7 is utilized exclusively for **persona contextualization, conversational narrative synthesis, and natural language communication** of pre-verified structured evidence.

---

## 2. End-to-End System Topology

```mermaid
flowchart TD
    subgraph Data Sources ["1. Heterogeneous Sources Layer"]
        S1["Source 1: Sales (15m Cadence)<br/>date × product × region × segment"]
        S2["Source 2: Marketing (2h Cadence)<br/>date × campaign × channel"]
        S3["Source 3: Inventory WMS (30m Cadence)<br/>date × product × warehouse"]
    end

    subgraph Reconciliation ["2. Reconciliation & Data Quality Layer"]
        RECON["Reconciliation Service<br/>Grain Aggregation, Null Imputation, Schema Alignment"]
        QUAL["Data Quality Engine<br/>Integrity Scans, Range Checks, SLA Breaches"]
        FRESH["Freshness SLA Engine<br/>Live Elapsed Time Monitoring vs SLA"]
        S1 --> RECON
        S2 --> RECON
        S3 --> RECON
        RECON --> QUAL
        RECON --> FRESH
    end

    subgraph Analytical Core ["3. Deterministic Analytics Engine"]
        SEM["KPI Semantic Layer<br/>Governed Contracts (5 Core KPIs)"]
        MAT["Materiality & Anomaly Engine<br/>Threshold (±5%) & Z-Score (|Z| ≥ 2.0)"]
        CONTRIB["Multi-Factor Contribution Engine<br/>Laspeyres Volume & Paasche Price Math"]
        DRILL["Hierarchical Root-Cause Engine<br/>SKU → Segment → Warehouse → Stockout"]
        CONF["Explainable Confidence Engine<br/>4-Factor Model & Contradiction Penalty"]
        ABSTAIN{"Confidence Check"}

        RECON --> SEM --> MAT --> CONTRIB --> DRILL --> CONF --> ABSTAIN
    end

    subgraph Security & Governance ["4. Security & Action Engine"]
        RBAC["Server-Side RBAC Engine<br/>CEO / Marketing / Operations Clearance"]
        ACT["Action Engine & Decision Rights<br/>Lever Mapping, Impact Bounds, Monitoring"]
        AUDIT["Immutable Audit Log"]
    end

    subgraph AI Synthesis ["5. AI Narrative Layer"]
        FILTER["Structured Evidence Filter<br/>Column Redaction & Zero Hallucination Context"]
        GEMINI["Gemini 3.7 Flash Model<br/>Persona-Adapted Synthesis"]
        FALLBACK["Deterministic Fallback Engine<br/>100% Offline Capability"]

        ABSTAIN -- "Sufficient (≥ 50%)" --> FILTER --> GEMINI
        GEMINI -. "Offline / Fallback" .-> FALLBACK
        ABSTAIN -- "Insufficient (< 50%)" --> ABST_OUT["Principled Abstention Narrative"]
    end

    subgraph Frontend UI ["6. Enterprise React Workspace"]
        DASH["Enterprise UI<br/>Overview, Insights, Actions, Data Health, Governance, Feedback, Telemetry"]
        FB["Feedback & Evaluation Loop Engine"]
        TELEM["Runtime Telemetry & Token Economics"]

        GEMINI --> DASH
        FALLBACK --> DASH
        ABST_OUT --> DASH
        ACT --> DASH
        RBAC --> DASH
        DASH --> FB
        DASH --> TELEM
        DASH --> AUDIT
    end
```

---

## 3. Component Breakdown

### 3.1 Heterogeneous Sources
1. **Sales (`source_sales`)**: Grain: `date x product x region x customer_segment`. Measures: `units`, `price`, `discount`, `orders`, `revenue`, `delivered_orders`. Refresh Cadence: 15 minutes.
2. **Marketing (`source_marketing`)**: Grain: `date x campaign x channel`. Measures: `spend`, `impressions`, `clicks`, `sessions`, `conversions`. Refresh Cadence: 2 hours.
3. **Inventory (`source_inventory`)**: Grain: `date x product x warehouse`. Measures: `stock_available`, `stockout`, `replenishment_quantity`. Refresh Cadence: 30 minutes.

### 3.2 Reconciliation & Data Health Layer
- Normalizes disparate time granularities and dimension keys.
- Implements automated checks for null rates, unmapped dimension joins, and out-of-range metrics.
- Dynamically computes freshness status: `HEALTHY` ($\le \text{SLA}$), `WARNING` ($\le 1.5\times \text{SLA}$), and `STALE` ($> 1.5\times \text{SLA}$).

### 3.3 Semantic KPI Layer
Contains governed formulas for the 5 Core KPIs:
- **Revenue**: $\sum(\text{units} \times \text{net\_price})$
- **Units Sold**: $\sum(\text{units})$
- **Average Order Value (AOV)**: $\text{Revenue} / \text{Orders}$
- **Conversion Rate**: $(\text{Conversions} / \text{Sessions}) \times 100$
- **Fulfillment Rate**: $(\text{Delivered Orders} / \text{Total Orders}) \times 100$

### 3.4 Multi-Factor Contribution Engine
Decomposes movements into:
- $\text{Volume Effect} = (Q_1 - Q_0) \times P_0 / R_0$
- $\text{Price Effect} = Q_1 \times (P_1 - P_0) / R_0$
- $\text{Mix Effect} = \text{Shift in high-margin vs low-margin segment revenue proportions}$
- $\text{Marketing Effect} = \text{Campaign conversion elasticity lift}$
- $\text{Seasonality Effect} = \text{Day-of-week STL decomposition index}$

### 3.5 Explainable Confidence Calibration
$$\text{Confidence} = \max(0, \min(100, 0.25 S_{\text{comp}} + 0.25 S_{\text{fresh}} + 0.25 S_{\text{stat}} + 0.25 S_{\text{hist}} - P_{\text{contra}}))$$
- Triggers **Abstention** when Confidence $< 50\%$ or when inter-source contradiction penalty exceeds $25\%$.

### 3.6 Server-Side Security (RBAC)
- Enforces role clearances for `CEO`, `Marketing Manager`, and `Operations Manager`.
- Rejects unauthorized queries with HTTP 403 Forbidden and records immutable audit logs.
- Redacts restricted columns before transmitting data to the client or LLM.

### 3.7 Gemini 3.7 AI Integration & Guardrails
- Input: Strict JSON structured analytical evidence only (no raw database rows).
- Output: Validated Pydantic schema for executive summary and persona briefing.
- Offline Fallback Engine: Provides high-quality persona-adapted narratives without external connectivity.
- Telemetry: Instruments runtime latencies (SQL, analytics, LLM), token consumption, and dollar costs.

# ANALYTICAL & STATISTICAL METHODOLOGY
## BusinessIntelligence.ai — Governed Mathematical Framework

---

## 1. Governed Core KPI Formulas

### 1.1 Gross Net Revenue
$$\text{Revenue} = \sum_{i} \Big( \text{units}_i \times \text{price}_i \times (1 - \text{discount}_i) \Big)$$
- **Grain**: `date x product x region x customer_segment`
- **Engine**: Deterministic SQL aggregation over `source_sales`.

### 1.2 Total Units Sold
$$\text{Units Sold} = \sum_{i} \text{units}_i$$

### 1.3 Average Order Value (AOV)
$$\text{AOV} = \frac{\text{Gross Net Revenue}}{\sum \text{Orders}}$$

### 1.4 Marketing Conversion Rate
$$\text{Conversion Rate (\%)} = \left( \frac{\sum \text{Conversions}}{\sum \text{Sessions}} \right) \times 100$$
- **Reconciliation**: Joins `source_marketing` traffic with `source_sales` order receipts.

### 1.5 Order Fulfillment Rate
$$\text{Fulfillment Rate (\%)} = \left( \frac{\sum \text{Delivered Orders}}{\sum \text{Total Orders}} \right) \times 100$$
- **Reconciliation**: Reconciles sales commitments against WMS delivery logs from `source_inventory`.

---

## 2. Materiality & Statistical Anomaly Detection

### 2.1 Dual-Filter Evaluation
A KPI movement $\Delta X = \frac{X_t - X_{t-1}}{X_{t-1}}$ is prioritized based on **both**:
1. **Business Materiality Threshold**: $|\Delta X| \ge \tau_{\text{business}}$ (Default $\pm 5.0\%$).
2. **Statistical Abnormality (Z-Score)**:
$$Z = \frac{X_{\text{daily\_equiv}} - \mu_{60d}}{\sigma_{60d}}$$
Where $\mu_{60d}$ and $\sigma_{60d}$ represent the mean and standard deviation of the 60-day historical baseline. An anomaly is flagged when $|Z| \ge 2.0$.

### 2.2 Materiality Priority Matrix
- **CRITICAL**: $|\Delta X| \ge 8.0\%$ AND $|Z| \ge 2.0$
- **HIGH**: $|\Delta X| \ge 5.0\%$ AND $|Z| \ge 2.0$
- **MEDIUM**: $|\Delta X| \ge 5.0\%$ OR $|Z| \ge 2.0$
- **LOW**: Below business and statistical thresholds.

---

## 3. Multi-Factor Contribution Decomposition

To determine why Revenue moved by $\Delta R = \frac{R_1 - R_0}{R_0}$, we apply index number decomposition:

### 3.1 Laspeyres Volume Effect
Isolates pure physical unit volume contraction/expansion at baseline prices:
$$\text{Contrib}_{\text{volume}} (\%) = \frac{(Q_1 - Q_0) \times P_0}{R_0} \times 100$$

### 3.2 Paasche Price & Discount Effect
Measures net realized pricing adjustments and promotional discounts:
$$\text{Contrib}_{\text{price}} (\%) = \frac{Q_1 \times (P_1 - P_0)}{R_0} \times 100$$

### 3.3 Fisher Ideal Mix Effect
Captures revenue share shifts across high-margin vs low-margin customer tiers (e.g. Enterprise vs Consumer):
$$\text{Contrib}_{\text{mix}} (\%) = \Delta \text{Share}_{\text{enterprise}} \times \lambda_{\text{margin\_weight}}$$

### 3.4 Marketing Attribution Lift
$$\text{Contrib}_{\text{marketing}} (\%) = \left( \frac{\text{Conv}_1 - \text{Conv}_0}{\text{Conv}_0} \right) \times \epsilon_{\text{revenue\_elasticity}}$$

### 3.5 Seasonality Adjustment
$$\text{Contrib}_{\text{seasonality}} (\%) = \left( \frac{\text{SeasonalIndex}_1 - \text{SeasonalIndex}_0}{\text{SeasonalIndex}_0} \right) \times 100$$

### 3.6 Mathematical Reconciliation & Residual
$$\text{Residual} = \left| \Delta R - \sum_{k} \text{Contrib}_k \right| < 0.05\%$$

---

## 4. Explainable Confidence Model

$$\text{Confidence Score} = \max\Big(0, \min\big(100, 0.25 S_{\text{comp}} + 0.25 S_{\text{fresh}} + 0.25 S_{\text{stat}} + 0.25 S_{\text{hist}} - P_{\text{contra}}\big)\Big)$$

Where:
- $S_{\text{comp}}$: Source data completeness % (nulls, unmapped joins).
- $S_{\text{fresh}}$: Freshness score based on elapsed time vs SLA.
- $S_{\text{stat}}$: Statistical sample significance and Z-score alignment.
- $S_{\text{hist}}$: Historical baseline adequacy ($\min(100, \frac{\text{days}}{60} \times 100)$).
- $P_{\text{contra}}$: Contradiction penalty (e.g., Sales drops while WMS reports 100% stock).

### 4.1 Abstention Rules
The system triggers **ABSTAIN** when:
1. Overall Confidence Score $< 50.0\%$.
2. Inter-source contradiction penalty $P_{\text{contra}} \ge 25.0\%$.
3. Critical data source is `STALE` (> 1.5x SLA).

### 4.2 Sparse History Handling
For new entities (e.g. "AI Laptop X" with 18 days history):
- Historical baseline support is capped at $30\%$.
- System flags `SPARSE_HISTORY` status.
- Falls back to Category Peer Benchmark (Laptops portfolio average).

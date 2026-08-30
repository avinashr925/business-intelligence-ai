# SECURITY, RBAC & AUDIT SPECIFICATION
## BusinessIntelligence.ai — Server-Side Access Control Framework

---

## 1. Security Architecture Principles

1. **Frontend Hiding is NOT Security**: Role enforcement is executed strictly on the backend API layer.
2. **Server-Side Authorization**: Every request is validated against the user's role, domain permissions, and restricted column policies.
3. **Data Redaction**: Confidential fields are stripped before database rows are formatted for client responses or LLM prompts.
4. **Immutable Audit Logging**: All security events, data accesses, and action commitments are permanently logged.

---

## 2. Governed Role Clearance Matrix

| Role | Allowed Domains | Redacted Restricted Columns | Permitted Decision Levers |
|---|---|---|---|
| **CEO** (`usr-ceo`) | `SALES`, `MARKETING`, `INVENTORY`, `EXECUTIVE`, `LOGISTICS`, `FINANCE` | *None (Full Clearance)* | `STRATEGY`, `PRICING`, `MARKETING`, `INVENTORY`, `LOGISTICS` |
| **Marketing Manager** (`usr-mkt`) | `MARKETING`, `SALES` | `supplier_cost`, `executive_margin`, `warehouse_operational_cost` | `MARKETING`, `PRICING` |
| **Operations Manager** (`usr-ops`) | `INVENTORY`, `LOGISTICS`, `SALES` | `campaign_cpa_confidential`, `executive_salary`, `channel_bidding_strategy` | `INVENTORY`, `LOGISTICS` |

---

## 3. Server-Side Enforcement Mechanics

- **HTTP 403 Forbidden**: When an unauthorized user calls a protected endpoint (e.g. Marketing Manager accessing `/api/security/test-restricted-ops`), the server terminates the request immediately with HTTP 403.
- **Audit Logging**: Every authorization denial records timestamp, user ID, role, resource, and denial reason in `audit_logs`.
- **LLM Context Sanitization**: The `filter_restricted_data()` service guarantees zero sensitive column leakage into AI prompts.

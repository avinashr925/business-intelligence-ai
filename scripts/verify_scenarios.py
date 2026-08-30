"""
Competition Scenario Verification Script
Tests all 5 competition scenarios end-to-end against the live API client:
- Scenario A: Multi-Factor Hero (High Confidence 92%)
- Scenario B: Low Confidence & Contradiction Abstention
- Scenario C: Sparse History / Category Benchmark
- Scenario D: Server-Side RBAC Rejection
- Scenario E: Cross-Persona Comparative Narratives
"""
import sys
import os

backend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend'))
if backend_path not in sys.path:
    sys.path.insert(0, backend_path)

from fastapi.testclient import TestClient
from app.main import app
from app.services.seed_data import seed_database

seed_database()
client = TestClient(app)

print("\n" + "="*80)
print("COMPETITION SCENARIO VERIFICATION")
print("="*80)

# 1. SCENARIO A: Hero Multi-Factor Decline
print("\n[TEST 1] Scenario A: Hero Multi-Factor Decline (Gross Revenue)")
res_a = client.post("/api/demo/run/scenario-a", headers={"x-user-id": "usr-ceo"}).json()
print(f"  KPI: {res_a['kpi_name']} | Movement: {res_a['formatted_change']} (Z={res_a['z_score']}, Priority={res_a['materiality_priority']})")
print(f"  Confidence: {res_a['confidence']['overall_score']}% ({res_a['confidence']['level']}) | Abstained: {res_a['is_abstained']}")
print(f"  Dominant Driver: {res_a['ranked_drivers'][0]['driver_name']} ({res_a['ranked_drivers'][0]['contribution_pct']}%)")
print(f"  Executive Summary: {res_a['executive_summary']}")
assert res_a['is_abstained'] is False
assert res_a['confidence']['overall_score'] >= 85.0
assert res_a['ranked_drivers'][0]['driver_name'] == "Volume Contraction"
assert res_a['materiality_priority'] in ["CRITICAL", "HIGH"]
print("  --> SCENARIO A PASSED!")

# 2. SCENARIO B: Low Confidence & Multi-Source Contradiction Abstention
print("\n[TEST 2] Scenario B: Low Confidence & Contradiction Abstention")
res_b = client.post("/api/demo/run/scenario-b", headers={"x-user-id": "usr-ceo"}).json()
print(f"  Confidence Score: {res_b['confidence']['overall_score']}% ({res_b['confidence']['level']})")
print(f"  Contradiction Penalty: {res_b['confidence']['contradiction_penalty']}%")
print(f"  Is Abstained: {res_b['is_abstained']}")
print(f"  Abstention Reason: {res_b['abstention_reason']}")
print(f"  Recommended Next Step: {res_b['recommended_data_next_step']}")
assert res_b['is_abstained'] is True
assert res_b['confidence']['overall_score'] < 70.0
assert res_b['confidence']['contradiction_penalty'] > 0
print("  --> SCENARIO B PASSED!")

# 3. SCENARIO C: Sparse History
print("\n[TEST 3] Scenario C: Sparse History Evaluation (AI Laptop X)")
res_c = client.post("/api/demo/run/scenario-c", headers={"x-user-id": "usr-ceo"}).json()
print(f"  Is Sparse History: {res_c['is_sparse_history']}")
print(f"  Historical Support: {res_c['confidence']['historical_support']}%")
print(f"  Confidence Score: {res_c['confidence']['overall_score']}% ({res_c['confidence']['level']})")
print(f"  Sparse History Notes: {res_c['sparse_history_notes']}")
assert res_c['is_sparse_history'] is True
assert res_c['confidence']['historical_support'] <= 60.0
assert res_c['confidence']['level'] == "MEDIUM"
print("  --> SCENARIO C PASSED!")

# 4. SCENARIO D: Server-Side RBAC
print("\n[TEST 4] Scenario D: Server-Side RBAC Enforcement")
ops_allowed = client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-ops"})
print(f"  Operations Manager accessing Ops endpoint -> Status: {ops_allowed.status_code}")
assert ops_allowed.status_code == 200

mkt_denied = client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-mkt"})
print(f"  Marketing Manager accessing Ops endpoint -> Status: {mkt_denied.status_code}")
assert mkt_denied.status_code == 403

unknown_denied = client.get("/api/security/context", headers={"x-user-id": "usr-unknown-bad-actor"})
print(f"  Unknown identity accessing context -> Status: {unknown_denied.status_code}")
assert unknown_denied.status_code in [401, 403]
print("  --> SCENARIO D PASSED!")

# 5. SCENARIO E: Cross-Persona Comparative Narratives
print("\n[TEST 5] Scenario E: Cross-Persona Comparative Narratives")
res_e = client.post("/api/demo/run/scenario-e", headers={"x-user-id": "usr-ceo"}).json()
for comp in res_e["persona_comparisons"]:
    print(f"  Persona: {comp['persona']} ({comp['focus']})")
    print(f"    Narrative Snippet: {comp['narrative'][:120]}...")
assert len(res_e["persona_comparisons"]) == 3
print("  --> SCENARIO E PASSED!")

print("\n" + "="*80)
print("ALL 5 COMPETITION SCENARIOS FULLY VERIFIED AND PASSING!")
print("="*80 + "\n")

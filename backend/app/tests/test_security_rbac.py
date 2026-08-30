"""
Automated Tests for Server-Side Security, RBAC, and Context Redaction
"""
import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.models.security import AuditLog

client = TestClient(app)


@pytest.fixture(scope="module", autouse=True)
def setup_db():
    seed_database()


def test_ceo_full_access():
    # CEO accesses restricted operations endpoint -> Allowed
    response = client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-ceo"})
    assert response.status_code == 200
    assert response.json()["status"] == "AUTHORIZED"

    # CEO accesses restricted marketing endpoint -> Allowed
    response = client.get("/api/security/test-restricted-mkt", headers={"x-user-id": "usr-ceo"})
    assert response.status_code == 200
    assert response.json()["status"] == "AUTHORIZED"


def test_operations_manager_access():
    # Operations Manager accesses operations endpoint -> Allowed
    response = client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-ops"})
    assert response.status_code == 200

    # Operations Manager accesses confidential marketing endpoint -> 403 Forbidden!
    response = client.get("/api/security/test-restricted-mkt", headers={"x-user-id": "usr-ops"})
    assert response.status_code == 403
    assert "Access Denied" in response.json()["detail"]


def test_marketing_manager_access():
    # Marketing Manager accesses marketing endpoint -> Allowed
    response = client.get("/api/security/test-restricted-mkt", headers={"x-user-id": "usr-mkt"})
    assert response.status_code == 200

    # Marketing Manager accesses confidential operations endpoint -> 403 Forbidden!
    response = client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-mkt"})
    assert response.status_code == 403
    assert "Access Denied" in response.json()["detail"]


def test_unknown_user_rejected():
    # Unknown user ID must receive HTTP 401/403 and never fall back to CEO!
    response = client.get("/api/security/context", headers={"x-user-id": "usr-unknown-attacker"})
    assert response.status_code in [401, 403]
    assert "Authentication failed" in response.json()["detail"]


def test_unauthorized_access_audit_logged():
    # Verify unauthorized attempt is recorded in immutable audit log
    db = SessionLocal()
    try:
        initial_denied_count = db.query(AuditLog).filter(AuditLog.authorization_result == "DENIED").count()
        client.get("/api/security/test-restricted-ops", headers={"x-user-id": "usr-mkt"})
        updated_denied_count = db.query(AuditLog).filter(AuditLog.authorization_result == "DENIED").count()
        assert updated_denied_count >= initial_denied_count + 1
    finally:
        db.close()

"""
Automated Tests for Multi-Factor Contribution Decomposition
Verifies mathematical decomposition and sum reconciliation.
"""
import pytest
from datetime import datetime
from app.core.utils import utc_now, timedelta
from app.database import SessionLocal
from app.services.seed_data import seed_database
from app.services.contribution_engine import ContributionEngine


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_revenue_contribution_decomposition(db):
    now = utc_now()
    current_start = now - timedelta(days=7)
    previous_start = now - timedelta(days=14)
    previous_end = current_start

    decomp = ContributionEngine.decompose_revenue_movement(
        db=db,
        current_start=current_start,
        current_end=now,
        previous_start=previous_start,
        previous_end=previous_end
    )

    assert "drivers" in decomp
    assert len(decomp["drivers"]) == 5
    assert decomp["reconciled"] is True
    assert decomp["residual_pct"] < 0.05

    # Check driver categories
    driver_names = [d["driver_name"] for d in decomp["drivers"]]
    assert "Volume Contraction" in driver_names
    assert "Price Realization & Discounts" in driver_names
    assert "Product & Segment Mix Shift" in driver_names
    assert "Marketing Campaign Lift" in driver_names
    assert "Calendar Seasonality" in driver_names

    # Check that Volume is the dominant driver
    volume_driver = next(d for d in decomp["drivers"] if d["driver_name"] == "Volume Contraction")
    assert volume_driver["is_dominant"] is True
    assert volume_driver["contribution_pct"] < -4.0  # ~ -5.2%

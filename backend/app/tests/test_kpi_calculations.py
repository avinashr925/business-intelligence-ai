"""
Automated Tests for Governed KPI Semantic Calculations
Verifies deterministic calculations for:
1. Revenue
2. Units Sold
3. Average Order Value (AOV)
4. Conversion Rate
5. Fulfillment Rate
"""
import pytest
from datetime import datetime
from app.core.utils import utc_now, timedelta
from app.database import SessionLocal, Base, engine
from app.services.seed_data import seed_database
from app.services.semantic_layer import SemanticLayerService


@pytest.fixture(scope="module")
def db():
    seed_database()
    session = SessionLocal()
    yield session
    session.close()


def test_kpi_definitions_exist(db):
    kpis = SemanticLayerService.get_kpi_definitions(db)
    kpi_ids = [k.id for k in kpis]
    assert "revenue" in kpi_ids
    assert "units_sold" in kpi_ids
    assert "aov" in kpi_ids
    assert "conversion_rate" in kpi_ids
    assert "fulfillment_rate" in kpi_ids


def test_revenue_calculation(db):
    now = utc_now()
    res = SemanticLayerService.calculate_kpi_value(db, "revenue", now - timedelta(days=7), now)
    assert res["value"] > 0
    assert "total_revenue" in res
    assert "units" in res
    assert "orders" in res


def test_units_sold_calculation(db):
    now = utc_now()
    res = SemanticLayerService.calculate_kpi_value(db, "units_sold", now - timedelta(days=7), now)
    assert res["value"] > 0
    assert res["value"] == res["units"]


def test_aov_calculation(db):
    now = utc_now()
    res = SemanticLayerService.calculate_kpi_value(db, "aov", now - timedelta(days=7), now)
    assert res["value"] > 0
    # AOV must equal Revenue / Orders
    expected_aov = round(res["total_revenue"] / res["orders"], 2)
    assert res["value"] == expected_aov


def test_conversion_rate_calculation(db):
    now = utc_now()
    res = SemanticLayerService.calculate_kpi_value(db, "conversion_rate", now - timedelta(days=7), now)
    assert res["value"] > 0
    assert res["value"] < 100.0
    assert "conversions" in res
    assert "sessions" in res


def test_fulfillment_rate_calculation(db):
    now = utc_now()
    res = SemanticLayerService.calculate_kpi_value(db, "fulfillment_rate", now - timedelta(days=7), now)
    assert res["value"] > 0
    assert res["value"] <= 100.0
    assert "delivered_orders" in res
    assert "total_orders" in res

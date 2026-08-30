"""
Database Models for Heterogeneous Data Sources, Dimensions, and Data Quality
"""
from datetime import datetime
from app.core.utils import utc_now
from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey, JSON, Index
from sqlalchemy.orm import relationship
from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    base_price = Column(Float, nullable=False)
    cost = Column(Float, nullable=False)
    created_at = Column(DateTime, default=utc_now)
    is_sparse_history = Column(Boolean, default=False)
    history_days = Column(Integer, default=90)


class Region(Base):
    __tablename__ = "regions"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    country = Column(String(50), nullable=False)


class CustomerSegment(Base):
    __tablename__ = "customer_segments"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    tier = Column(String(50), nullable=False)


class Warehouse(Base):
    __tablename__ = "warehouses"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    region_id = Column(String(50), ForeignKey("regions.id"), nullable=False)
    capacity = Column(Integer, nullable=False)


class Campaign(Base):
    __tablename__ = "campaigns"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    channel = Column(String(50), nullable=False)
    budget = Column(Float, nullable=False)
    target_segment = Column(String(50), nullable=True)


# --- HETEROGENEOUS SOURCE 1: SALES ---
# Grain: date x product x region x customer_segment
# Refresh Cadence: 15 minutes
class SalesRecord(Base):
    __tablename__ = "source_sales"

    id = Column(Integer, primary_key=True, autoincrement=True)
    date = Column(DateTime, nullable=False, index=True)
    product_id = Column(String(50), ForeignKey("products.id"), nullable=False, index=True)
    region_id = Column(String(50), ForeignKey("regions.id"), nullable=False)
    customer_segment = Column(String(50), ForeignKey("customer_segments.id"), nullable=False)
    
    units = Column(Integer, nullable=False)
    price = Column(Float, nullable=False)
    discount = Column(Float, default=0.0)
    orders = Column(Integer, nullable=False)
    revenue = Column(Float, nullable=False)
    delivered_orders = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=utc_now)

    __table_args__ = (
        Index("idx_sales_date_prod_reg", "date", "product_id", "region_id"),
    )


# --- HETEROGENEOUS SOURCE 2: MARKETING ---
# Grain: date x campaign x channel
# Refresh Cadence: 2 hours
class MarketingRecord(Base):
    __tablename__ = "source_marketing"

    id = Column(Integer, primary_key=True, autoincrement=True)
    date = Column(DateTime, nullable=False, index=True)
    campaign_id = Column(String(50), ForeignKey("campaigns.id"), nullable=False)
    channel = Column(String(50), nullable=False, index=True)
    
    spend = Column(Float, nullable=False)
    impressions = Column(Integer, nullable=False)
    clicks = Column(Integer, nullable=False)
    sessions = Column(Integer, nullable=False)
    conversions = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=utc_now)


# --- HETEROGENEOUS SOURCE 3: INVENTORY ---
# Grain: date x product x warehouse
# Refresh Cadence: 30 minutes
class InventoryRecord(Base):
    __tablename__ = "source_inventory"

    id = Column(Integer, primary_key=True, autoincrement=True)
    date = Column(DateTime, nullable=False, index=True)
    product_id = Column(String(50), ForeignKey("products.id"), nullable=False, index=True)
    warehouse_id = Column(String(50), ForeignKey("warehouses.id"), nullable=False)
    
    stock_available = Column(Integer, nullable=False)
    stockout = Column(Boolean, default=False)
    replenishment_quantity = Column(Integer, default=0)
    created_at = Column(DateTime, default=utc_now)

    __table_args__ = (
        Index("idx_inv_date_prod_wh", "date", "product_id", "warehouse_id"),
    )


# --- RECONCILIATION & DATA HEALTH ---
class DataSourceMetadata(Base):
    __tablename__ = "data_source_metadata"

    id = Column(String(50), primary_key=True)
    name = Column(String(100), nullable=False)
    grain = Column(String(100), nullable=False)
    refresh_cadence_minutes = Column(Integer, nullable=False)
    freshness_sla_minutes = Column(Integer, nullable=False)
    last_refresh_at = Column(DateTime, nullable=False)
    record_count = Column(Integer, default=0)
    completeness_score = Column(Float, default=100.0)
    status = Column(String(20), default="HEALTHY")  # HEALTHY, WARNING, STALE
    is_active = Column(Boolean, default=True)


class DataQualityCheckLog(Base):
    __tablename__ = "data_quality_check_logs"

    id = Column(Integer, primary_key=True, autoincrement=True)
    source_id = Column(String(50), nullable=False)
    check_name = Column(String(100), nullable=False)
    check_type = Column(String(50), nullable=False)  # NULL_CHECK, DUPLICATE_CHECK, INTEGRITY_CHECK, RANGE_CHECK
    status = Column(String(20), nullable=False)  # PASSED, WARNING, FAILED
    details = Column(JSON, nullable=True)
    severity = Column(String(20), default="LOW")
    executed_at = Column(DateTime, default=utc_now)

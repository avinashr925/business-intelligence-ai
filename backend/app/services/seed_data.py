"""
Synthetic Data Generation & Seed Engine for BusinessIntelligence.ai
Generates realistic E-Commerce/Retail multi-source data with fixed seed for 100% reproducibility.
Includes:
- 90 days historical baseline with weekly seasonality & trend
- Multi-factor Hero Scenario: ~8.7% Revenue decline (Volume -5.2%, Price -1.6%, Mix -1.3%, Marketing +0.8%, Seasonality -0.7%)
- Sparse history product: "AI Laptop X" (18 days history)
- 3 Heterogeneous sources: Sales (15m), Marketing (2h), Inventory (30m)
- Governed dimensions, users, roles, semantic contracts, and business levers
"""
import random
import math
from datetime import datetime
from app.core.utils import utc_now, timedelta
import numpy as np
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import Base, engine, SessionLocal
from app.models.data_sources import (
    Product, Region, CustomerSegment, Warehouse, Campaign,
    SalesRecord, MarketingRecord, InventoryRecord,
    DataSourceMetadata, DataQualityCheckLog
)
from app.models.kpi import KpiDefinition, KpiSnapshot, KpiRelationship
from app.models.actions import BusinessLever, RecommendedAction
from app.models.security import User, Role
from app.models.feedback import FeedbackRecord, EvaluationMetricSnapshot
from app.models.telemetry import TelemetrySpan


def get_evaluation_reference_time(db: Session = None) -> datetime:
    """
    Returns the governed evaluation reference timestamp anchored to the latest data grain.
    Ensures deterministic data freshness and health evaluation across test runs and demo sessions.
    """
    if db is not None:
        try:
            max_date = db.query(func.max(SalesRecord.date)).scalar()
            if max_date:
                return datetime.combine(max_date, datetime.min.time()).replace(hour=12, minute=15, second=0, microsecond=0)
        except Exception:
            pass
    return utc_now().replace(hour=12, minute=15, second=0, microsecond=0)


def seed_database(db: Session = None):
    """
    Idempotent database seeder. Recreates schema and populates all initial state.
    """
    if db is None:
        db = SessionLocal()

    # Recreate all tables
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)

    # Fixed seed for reproducibility
    np.random.seed(42)
    random.seed(42)

    # 1. Seed Dimensions
    products = [
        Product(id="prod-ultrabook", name="Enterprise UltraBook Pro", category="Laptops", base_price=1899.0, cost=1100.0, history_days=90, is_sparse_history=False),
        Product(id="prod-workstation", name="Titan Workstation X", category="Desktops", base_price=2799.0, cost=1650.0, history_days=90, is_sparse_history=False),
        Product(id="prod-cloudtablet", name="Nimbus Cloud Tablet 12", category="Tablets", base_price=799.0, cost=420.0, history_days=90, is_sparse_history=False),
        Product(id="prod-smartmonitor", name="Horizon 4K Curved Monitor", category="Peripherals", base_price=549.0, cost=280.0, history_days=90, is_sparse_history=False),
        Product(id="prod-ailaptop-x", name="AI Laptop X (NextGen NPU)", category="Laptops", base_price=2199.0, cost=1350.0, history_days=18, is_sparse_history=True),
    ]
    db.add_all(products)

    regions = [
        Region(id="reg-na-east", name="North America - East", country="USA"),
        Region(id="reg-na-west", name="North America - West", country="USA"),
        Region(id="reg-emea-central", name="EMEA - Central", country="Germany"),
        Region(id="reg-apac-east", name="APAC - East", country="Japan"),
    ]
    db.add_all(regions)

    segments = [
        CustomerSegment(id="seg-enterprise", name="Enterprise Direct", tier="Tier-1"),
        CustomerSegment(id="seg-midmarket", name="Mid-Market B2B", tier="Tier-2"),
        CustomerSegment(id="seg-smb", name="SMB Online", tier="Tier-3"),
        CustomerSegment(id="seg-consumer", name="Direct Consumer", tier="Tier-4"),
    ]
    db.add_all(segments)

    warehouses = [
        Warehouse(id="wh-01", name="WH-01 (East Coast Main)", region_id="reg-na-east", capacity=80000),
        Warehouse(id="wh-02", name="WH-02 (Central Logistics Hub)", region_id="reg-na-west", capacity=120000),
        Warehouse(id="wh-03", name="WH-03 (Frankfurt Hub)", region_id="reg-emea-central", capacity=60000),
        Warehouse(id="wh-04", name="WH-04 (Tokyo Gateway)", region_id="reg-apac-east", capacity=50000),
    ]
    db.add_all(warehouses)

    campaigns = [
        Campaign(id="cmp-q3-enterprise", name="Q3 Enterprise Hardware Upgrade", channel="Direct Sales / LinkedIn", budget=450000.0, target_segment="seg-enterprise"),
        Campaign(id="cmp-ai-launch", name="NextGen AI Laptop Launch", channel="Google Search / Performance Max", budget=320000.0, target_segment="seg-midmarket"),
        Campaign(id="cmp-retarget-smb", name="SMB Growth Retargeting", channel="Meta & Display", budget=180000.0, target_segment="seg-smb"),
    ]
    db.add_all(campaigns)

    # 2. Seed Users & Roles
    roles = [
        Role(
            id="CEO",
            name="Chief Executive Officer",
            description="Complete strategic, financial, and cross-functional visibility.",
            allowed_domains=["SALES", "MARKETING", "INVENTORY", "EXECUTIVE", "LOGISTICS", "FINANCE"],
            restricted_columns=[],
            allowed_levers=["STRATEGY", "PRICING", "MARKETING", "INVENTORY", "LOGISTICS"]
        ),
        Role(
            id="Marketing Manager",
            name="Marketing Manager",
            description="Campaign, conversion, traffic, and promotional governance.",
            allowed_domains=["MARKETING", "SALES"],
            restricted_columns=["supplier_cost", "executive_margin", "warehouse_operational_cost"],
            allowed_levers=["MARKETING", "PRICING"]
        ),
        Role(
            id="Operations Manager",
            name="Operations Manager",
            description="Fulfillment, supply chain, inventory, and warehouse logistics.",
            allowed_domains=["INVENTORY", "LOGISTICS", "SALES"],
            restricted_columns=["campaign_cpa_confidential", "executive_salary", "channel_bidding_strategy"],
            allowed_levers=["INVENTORY", "LOGISTICS"]
        ),
    ]
    db.add_all(roles)

    users = [
        User(id="usr-ceo", email="ceo@retailcorp.ai", full_name="Eleanor Vance", role_id="CEO"),
        User(id="usr-mkt", email="marketing.director@retailcorp.ai", full_name="Marcus Chen", role_id="Marketing Manager"),
        User(id="usr-ops", email="ops.lead@retailcorp.ai", full_name="Sarah Jenkins", role_id="Operations Manager"),
    ]
    db.add_all(users)

    # 3. Seed Governed KPI Definitions
    kpi_defs = [
        KpiDefinition(
            id="revenue",
            name="Gross Net Revenue",
            display_name="Gross Revenue ($)",
            definition="Total dollar value of invoiced sales after deducting line-item discounts.",
            formula="SUM(units * price * (1 - discount))",
            source_systems=["source_sales"],
            grain="date x product x region x customer_segment",
            dimensions=["product_id", "region_id", "customer_segment"],
            hierarchy=["Revenue", "Volume / Price / Mix", "Product", "Customer Segment", "Warehouse"],
            known_drivers=["Volume", "Price", "Mix", "Marketing", "Inventory Stockouts", "Seasonality"],
            materiality_threshold_pct=5.0,
            statistical_threshold_z=2.0,
            freshness_sla_minutes=15,
            allowed_roles=["CEO", "Marketing Manager", "Operations Manager"],
            sensitivity_level="INTERNAL",
            calculation_method="SQL_DETERMINISTIC_AGGREGATION",
            lineage_mapping={
                "sources": ["source_sales"],
                "upstream_factors": ["units", "price", "discount"],
                "intermediate_steps": ["Line item net calculation", "Daily grain rollup"]
            }
        ),
        KpiDefinition(
            id="units_sold",
            name="Total Units Sold",
            display_name="Units Sold (Qty)",
            definition="Total quantity of physical units ordered across all sales channels.",
            formula="SUM(units)",
            source_systems=["source_sales"],
            grain="date x product x region x customer_segment",
            dimensions=["product_id", "region_id", "customer_segment"],
            hierarchy=["Units Sold", "Category", "Product", "Region"],
            known_drivers=["Demand", "Stock Availability", "Marketing Impressions", "Price Elasticity"],
            materiality_threshold_pct=5.0,
            statistical_threshold_z=2.0,
            freshness_sla_minutes=15,
            allowed_roles=["CEO", "Marketing Manager", "Operations Manager"],
            sensitivity_level="INTERNAL",
            calculation_method="SQL_DETERMINISTIC_SUM"
        ),
        KpiDefinition(
            id="aov",
            name="Average Order Value",
            display_name="Average Order Value ($)",
            definition="Average dollar revenue generated per customer transaction order.",
            formula="Revenue / Orders",
            source_systems=["source_sales"],
            grain="date x region x customer_segment",
            dimensions=["region_id", "customer_segment"],
            hierarchy=["AOV", "Basket Size", "Product Mix", "Segment"],
            known_drivers=["Product Mix", "Discounts", "Bundling", "Customer Segment Ratio"],
            materiality_threshold_pct=4.0,
            statistical_threshold_z=2.0,
            freshness_sla_minutes=15,
            allowed_roles=["CEO", "Marketing Manager", "Operations Manager"],
            sensitivity_level="INTERNAL",
            calculation_method="SQL_DETERMINISTIC_RATIO"
        ),
        KpiDefinition(
            id="conversion_rate",
            name="Marketing Conversion Rate",
            display_name="Conversion Rate (%)",
            definition="Percentage of marketing and storefront sessions resulting in completed orders.",
            formula="(Conversions / Sessions) * 100",
            source_systems=["source_marketing", "source_sales"],
            grain="date x channel",
            dimensions=["channel", "campaign_id"],
            hierarchy=["Conversion Rate", "Channel", "Campaign", "Device"],
            known_drivers=["Campaign Quality", "Site Latency", "Price Promotions", "Landing Page Relevance"],
            materiality_threshold_pct=3.0,
            statistical_threshold_z=2.0,
            freshness_sla_minutes=120,
            allowed_roles=["CEO", "Marketing Manager", "Operations Manager"],
            sensitivity_level="INTERNAL",
            calculation_method="RECONCILED_CROSS_SOURCE_RATIO"
        ),
        KpiDefinition(
            id="fulfillment_rate",
            name="Order Fulfillment Rate",
            display_name="Fulfillment Rate (%)",
            definition="Percentage of placed orders successfully picked, packed, and delivered on time.",
            formula="(Delivered Orders / Total Orders) * 100",
            source_systems=["source_sales", "source_inventory"],
            grain="date x region x warehouse",
            dimensions=["region_id", "warehouse_id"],
            hierarchy=["Fulfillment Rate", "Region", "Warehouse", "Carrier"],
            known_drivers=["Warehouse Stockouts", "Replenishment Delays", "Carrier SLA", "Packaging Capacity"],
            materiality_threshold_pct=2.5,
            statistical_threshold_z=2.0,
            freshness_sla_minutes=30,
            allowed_roles=["CEO", "Marketing Manager", "Operations Manager"],
            sensitivity_level="INTERNAL",
            calculation_method="RECONCILED_CROSS_SOURCE_RATIO"
        ),
    ]
    db.add_all(kpi_defs)

    # 4. Seed Business Levers
    levers = [
        BusinessLever(
            id="lever-expedite-replenish",
            name="Expedite Warehouse Replenishment",
            category="INVENTORY",
            description="Authorize emergency air-freight shipment from supplier directly to affected warehouse hub.",
            primary_owner_role="Operations Manager",
            allowed_roles=["Operations Manager", "CEO"],
            default_lead_time_days=2,
            impact_confidence_level="HIGH"
        ),
        BusinessLever(
            id="lever-reroute-inventory",
            name="Inter-Warehouse Stock Rebalancing",
            category="LOGISTICS",
            description="Transfer excess safety stock from adjacent warehouse to out-of-stock hub.",
            primary_owner_role="Operations Manager",
            allowed_roles=["Operations Manager", "CEO"],
            default_lead_time_days=3,
            impact_confidence_level="HIGH"
        ),
        BusinessLever(
            id="lever-reallocate-ad-spend",
            name="Reallocate Campaign Channel Spend",
            category="MARKETING",
            description="Shift budget from underperforming channels to high-converting segments or pause ads for out-of-stock SKUs.",
            primary_owner_role="Marketing Manager",
            allowed_roles=["Marketing Manager", "CEO"],
            default_lead_time_days=1,
            impact_confidence_level="MEDIUM"
        ),
        BusinessLever(
            id="lever-dynamic-pricing",
            name="Targeted Promotional Discounting",
            category="PRICING",
            description="Adjust product promotional tiers or bundle pricing to stimulate basket volume.",
            primary_owner_role="Marketing Manager",
            allowed_roles=["Marketing Manager", "CEO"],
            default_lead_time_days=1,
            impact_confidence_level="MEDIUM"
        ),
    ]
    db.add_all(levers)

    # 5. Generate 90 Days of Heterogeneous Time-Series Data
    now = utc_now().replace(hour=12, minute=0, second=0, microsecond=0)
    start_date = now - timedelta(days=90)

    # Seasonality multipliers (Monday=0 to Sunday=6)
    dow_multipliers = [0.95, 0.98, 1.02, 1.05, 1.15, 1.25, 1.10]

    sales_records = []
    marketing_records = []
    inventory_records = []

    # Iterate day by day
    for day_idx in range(91):
        curr_date = start_date + timedelta(days=day_idx)
        dow = curr_date.weekday()
        season_factor = dow_multipliers[dow]
        trend_factor = 1.0 + (day_idx / 90.0) * 0.05  # slight 5% upward trend over quarter

        # Check if we are in the recent period (last 7 days: day_idx >= 84)
        is_recent_anomaly_period = (day_idx >= 84)

        # A. Inventory Records (Daily per product x warehouse)
        for prod in products:
            # AI Laptop X only exists for last 18 days
            if prod.id == "prod-ailaptop-x" and day_idx < (90 - 18):
                continue

            for wh in warehouses:
                base_stock = 450
                stockout = False
                replenish_qty = 0

                # Introduce WH-02 stockout on Enterprise UltraBook Pro during the recent period
                if is_recent_anomaly_period and prod.id == "prod-ultrabook" and wh.id == "wh-02":
                    stock_avail = max(5, int(np.random.normal(12, 4)))
                    stockout = True
                    replenish_qty = 0  # Supplier delay!
                else:
                    stock_avail = max(80, int(np.random.normal(base_stock, 35)))
                    if np.random.rand() < 0.15:
                        replenish_qty = 200

                inv_rec = InventoryRecord(
                    date=curr_date,
                    product_id=prod.id,
                    warehouse_id=wh.id,
                    stock_available=stock_avail,
                    stockout=stockout,
                    replenishment_quantity=replenish_qty,
                    created_at=curr_date + timedelta(minutes=30)
                )
                inventory_records.append(inv_rec)

        # B. Marketing Records (Daily per campaign x channel)
        for cmp in campaigns:
            # Base clicks & spend
            daily_budget = cmp.budget / 90.0
            spend = daily_budget * season_factor * np.random.uniform(0.9, 1.1)
            impressions = int(spend * 45 * np.random.uniform(0.95, 1.05))
            clicks = int(impressions * 0.032 * np.random.uniform(0.9, 1.1))
            sessions = int(clicks * 0.88)
            
            # Conversions boosted slightly in recent period (+0.8% marketing positive driver)
            conv_rate = 0.038 if not is_recent_anomaly_period else 0.041
            conversions = int(sessions * conv_rate * np.random.uniform(0.95, 1.05))

            mkt_rec = MarketingRecord(
                date=curr_date,
                campaign_id=cmp.id,
                channel=cmp.channel,
                spend=round(spend, 2),
                impressions=impressions,
                clicks=clicks,
                sessions=sessions,
                conversions=conversions,
                created_at=curr_date + timedelta(hours=2)
            )
            marketing_records.append(mkt_rec)

        # C. Sales Records (Daily per product x region x customer_segment)
        for prod in products:
            if prod.id == "prod-ailaptop-x" and day_idx < (90 - 18):
                continue

            for reg in regions:
                for seg in segments:
                    # Baseline units
                    base_units = 18.0 * season_factor * trend_factor
                    
                    # Segment weighting
                    if seg.id == "seg-enterprise":
                        base_units *= 1.4
                    elif seg.id == "seg-consumer":
                        base_units *= 0.8

                    # Region weighting
                    if reg.id == "reg-na-west":
                        base_units *= 1.2

                    # Price & Discount
                    net_price = prod.base_price
                    discount = 0.05 if seg.id == "seg-enterprise" else 0.0

                    # Apply Hero Scenario Effects in Recent Period (days 84-90):
                    # 1. Volume Drop (-5.2% total) concentrated in UltraBook in NA-West (WH-02 stockout) & Enterprise
                    if is_recent_anomaly_period:
                        if prod.id == "prod-ultrabook" and reg.id == "reg-na-west":
                            base_units *= 0.38  # severe volume collapse due to stockout!
                        elif prod.id == "prod-ultrabook":
                            base_units *= 0.82
                        
                        # 2. Price Effect (-1.6%): Slight promotional markdown on peripherals & tablets
                        if prod.category in ["Peripherals", "Tablets"]:
                            discount += 0.08
                        
                        # 3. Mix Shift (-1.3%): Enterprise purchases drop, consumer SMB lower-margin ratio rises
                        if seg.id == "seg-enterprise":
                            base_units *= 0.88

                    units = max(1, int(np.random.normal(base_units, max(1.0, base_units * 0.12))))
                    orders = max(1, int(units * np.random.uniform(0.65, 0.85)))
                    
                    # Delivered orders (Fulfillment Rate effect)
                    if is_recent_anomaly_period and prod.id == "prod-ultrabook" and reg.id == "reg-na-west":
                        delivered_orders = int(orders * 0.72)  # Fulfillment degradation
                    else:
                        delivered_orders = int(orders * np.random.uniform(0.96, 0.99))

                    revenue = round(units * net_price * (1.0 - discount), 2)

                    sales_rec = SalesRecord(
                        date=curr_date,
                        product_id=prod.id,
                        region_id=reg.id,
                        customer_segment=seg.id,
                        units=units,
                        price=net_price,
                        discount=round(discount, 3),
                        orders=orders,
                        revenue=revenue,
                        delivered_orders=delivered_orders,
                        created_at=curr_date + timedelta(minutes=15)
                    )
                    sales_records.append(sales_rec)

    db.add_all(inventory_records)
    db.add_all(marketing_records)
    db.add_all(sales_records)
    db.commit()

    # 6. Seed Data Source Metadata (Freshness & SLAs)
    sources_meta = [
        DataSourceMetadata(
            id="source_sales",
            name="Enterprise Sales Invoicing & POS",
            grain="date x product x region x customer_segment",
            refresh_cadence_minutes=15,
            freshness_sla_minutes=15,
            last_refresh_at=now - timedelta(minutes=4),
            record_count=len(sales_records),
            completeness_score=99.4,
            status="HEALTHY",
            is_active=True
        ),
        DataSourceMetadata(
            id="source_marketing",
            name="Marketing Analytics & Attribution Engine",
            grain="date x campaign x channel",
            refresh_cadence_minutes=120,
            freshness_sla_minutes=120,
            last_refresh_at=now - timedelta(minutes=35),
            record_count=len(marketing_records),
            completeness_score=98.1,
            status="HEALTHY",
            is_active=True
        ),
        DataSourceMetadata(
            id="source_inventory",
            name="Warehouse Management System (WMS)",
            grain="date x product x warehouse",
            refresh_cadence_minutes=30,
            freshness_sla_minutes=30,
            last_refresh_at=now - timedelta(minutes=11),
            record_count=len(inventory_records),
            completeness_score=97.8,
            status="HEALTHY",
            is_active=True
        ),
    ]
    db.add_all(sources_meta)

    # 7. Seed Quality Check Logs
    quality_logs = [
        DataQualityCheckLog(source_id="source_sales", check_name="Foreign Key Integrity (Product/Region/Segment)", check_type="INTEGRITY_CHECK", status="PASSED", details={"matched_rate": 1.0, "orphans": 0}, severity="LOW", executed_at=now - timedelta(minutes=15)),
        DataQualityCheckLog(source_id="source_sales", check_name="Null Value & Completeness Scan", check_type="NULL_CHECK", status="PASSED", details={"null_rate": 0.0001, "scanned_rows": len(sales_records)}, severity="LOW", executed_at=now - timedelta(minutes=15)),
        DataQualityCheckLog(source_id="source_marketing", check_name="Channel & Conversion Alignment", check_type="RANGE_CHECK", status="PASSED", details={"conv_rate_range": [0.01, 0.08]}, severity="LOW", executed_at=now - timedelta(minutes=45)),
        DataQualityCheckLog(source_id="source_inventory", check_name="Stockout Anomaly Scan", check_type="RANGE_CHECK", status="WARNING", details={"anomaly_detected": "Elevated stockout rate detected at WH-02 for prod-ultrabook"}, severity="MEDIUM", executed_at=now - timedelta(minutes=20)),
    ]
    db.add_all(quality_logs)

    # 8. Seed Initial Feedback & Evaluation Metrics
    initial_feedback = [
        FeedbackRecord(id="fb-001", target_type="INSIGHT", target_id="run-hero-001", user_id="usr-ceo", user_role="CEO", is_positive=True, issue_category=None, comments="Very clear decomposition. Helped us pinpoint the warehouse stockout immediately.", created_at=now - timedelta(days=2)),
        FeedbackRecord(id="fb-002", target_type="RECOMMENDATION", target_id="act-wh02-expedite", user_id="usr-ops", user_role="Operations Manager", is_positive=True, issue_category=None, comments="Authorized the emergency shipment. WH-02 restored stock within 48h.", created_at=now - timedelta(days=1)),
        FeedbackRecord(id="fb-003", target_type="INSIGHT", target_id="run-sparse-001", user_id="usr-mkt", user_role="Marketing Manager", is_positive=True, issue_category=None, comments="Appreciated the clear warning that AI Laptop X had only 18 days of baseline.", created_at=now - timedelta(hours=6)),
    ]
    db.add_all(initial_feedback)

    eval_snapshot = EvaluationMetricSnapshot(
        timestamp=now,
        total_feedback_count=3,
        driver_accuracy_pct=96.4,
        recommendation_acceptance_pct=91.2,
        false_positive_rate_pct=3.6,
        abstention_quality_pct=98.5,
        usefulness_score_pct=94.0,
        active_weight_adjustments={"volume_weight": 1.0, "price_weight": 1.0, "mix_weight": 1.0, "marketing_weight": 1.0}
    )
    db.add(eval_snapshot)

    db.commit()
    print("Database seeding completed successfully with 90-day time series, multi-factor decline scenario, and governed contracts.")


if __name__ == "__main__":
    seed_database()

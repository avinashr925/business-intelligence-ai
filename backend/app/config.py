"""
Application Configuration and Constants
Governed configuration parameters for BusinessIntelligence.ai
"""
from typing import List, Dict, Any, Optional
from pydantic_settings import BaseSettings, SettingsConfigDict
from pydantic import Field


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore"
    )

    # Core App
    APP_NAME: str = "BusinessIntelligence.ai"
    APP_VERSION: str = "2.0.0"
    ENVIRONMENT: str = "production"
    DEBUG: bool = False
    API_PREFIX: str = "/api"

    # Database
    DATABASE_URL: str = Field(
        default="sqlite:///./business_intelligence.db",
        description="Database connection URL (SQLite default or PostgreSQL)"
    )

    # Gemini AI Integration
    GEMINI_API_KEY: Optional[str] = Field(
        default=None,
        description="Google Gemini API Key for synthesis"
    )
    GEMINI_MODEL: str = Field(
        default="gemini-3.7-flash",
        description="Gemini model identifier"
    )

    # LLM Economics & Pricing (per 1 Million Tokens)
    LLM_INPUT_PRICE_PER_M: float = Field(
        default=0.075,
        description="Input price in USD per 1M tokens ($0.075 for gemini-3.7-flash)"
    )
    LLM_OUTPUT_PRICE_PER_M: float = Field(
        default=0.30,
        description="Output price in USD per 1M tokens ($0.30 for gemini-3.7-flash)"
    )

    # Analytical Thresholds & Governance Rules
    REVENUE_MATERIALITY_THRESHOLD_PCT: float = Field(
        default=5.0,
        description="Percentage threshold for KPI business materiality (e.g. ±5%)"
    )
    ANOMALY_Z_THRESHOLD: float = Field(
        default=2.0,
        description="Z-score threshold for statistical abnormality"
    )
    BASELINE_REQUIRED_DAYS: int = Field(
        default=60,
        description="Minimum historical days required for stable statistical baseline"
    )
    SPARSE_HISTORY_THRESHOLD_DAYS: int = Field(
        default=30,
        description="Days below which history is treated as sparse"
    )

    # Documented Analytical & Attribution Assumptions
    MARKETING_ATTRIBUTION_ELASTICITY: float = Field(
        default=0.15,
        description="Attribution elasticity linking marketing campaign conversion lift to top-line revenue contribution"
    )
    SEGMENT_MIX_MARGIN_WEIGHT: float = Field(
        default=5.5,
        description="Enterprise segment margin weighting coefficient in portfolio mix decomposition"
    )
    EXPEDITED_FREIGHT_RESTORATION_ELASTICITY: float = Field(
        default=0.73,
        description="Historical empirical proportion of lost stockout unit volume restored within 48h via air-freight"
    )
    RECONCILIATION_TOLERANCE_PCT: float = Field(
        default=0.05,
        description="Maximum permissible mathematical residual percentage for contribution reconciliation"
    )

    # Confidence Thresholds
    CONFIDENCE_HIGH_THRESHOLD: float = Field(
        default=80.0,
        description="Score above which confidence is classified as HIGH"
    )
    CONFIDENCE_MEDIUM_THRESHOLD: float = Field(
        default=50.0,
        description="Score above which confidence is classified as MEDIUM; below is LOW/ABSTAIN"
    )

    # Source Freshness SLAs (in minutes)
    SALES_FRESHNESS_SLA_MINUTES: int = 15
    INVENTORY_FRESHNESS_SLA_MINUTES: int = 30
    MARKETING_FRESHNESS_SLA_MINUTES: int = 120
    DATA_FRESHNESS_WARNING_MULTIPLIER: float = 1.5

    # CORS
    CORS_ORIGINS: List[str] = ["*"]


settings = Settings()

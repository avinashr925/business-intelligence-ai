"""
BusinessIntelligence.ai FastAPI Application Entry Point
"""
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.database import engine, Base, SessionLocal
from app.api import api_router
from app.services.seed_data import seed_database
from app.models.kpi import KpiDefinition


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifespan event handler: verifies database and seeds baseline if empty."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # Check if database has been seeded
        has_kpis = db.query(KpiDefinition).first() is not None
        if not has_kpis:
            print("[INFO] Database uninitialized. Seeding 90-day time-series and demo scenarios...")
            seed_database(db)
        else:
            print("[INFO] Governed database connected and ready.")
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Production-grade KPI Intelligence-to-Action Engine with Governed Semantics, Multi-Factor Driver Decomposition, Explainable Confidence, and Gemini AI synthesis.",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include main API router
app.include_router(api_router, prefix=settings.API_PREFIX)


@app.get("/")
def root():
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "ONLINE",
        "governed_principles": [
            "The LLM is NOT the source of quantitative truth.",
            "All KPI calculations, anomalies, contributions, and confidence scores are computed deterministically.",
            "Full traceability to source systems with active freshness SLAs."
        ],
        "api_docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {"status": "HEALTHY", "environment": settings.ENVIRONMENT}

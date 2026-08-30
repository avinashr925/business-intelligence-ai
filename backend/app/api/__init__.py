"""
API router aggregator
"""
from fastapi import APIRouter
from app.api.kpis import router as kpis_router
from app.api.analysis import router as analysis_router
from app.api.actions import router as actions_router
from app.api.data_health import router as data_health_router
from app.api.governance import router as governance_router
from app.api.feedback import router as feedback_router
from app.api.telemetry import router as telemetry_router
from app.api.security import router as security_router
from app.api.demo import router as demo_router

api_router = APIRouter()
api_router.include_router(kpis_router)
api_router.include_router(analysis_router)
api_router.include_router(actions_router)
api_router.include_router(data_health_router)
api_router.include_router(governance_router)
api_router.include_router(feedback_router)
api_router.include_router(telemetry_router)
api_router.include_router(security_router)
api_router.include_router(demo_router)

__all__ = ["api_router"]

"""
API Dependencies
"""
from fastapi import Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.security import get_current_user, require_role, require_domain_access

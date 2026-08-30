"""
Database Initialization and Seeding Script
"""
import sys
import os

# Add backend directory to sys.path
backend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend'))
if backend_path not in sys.path:
    sys.path.insert(0, backend_path)

from app.services.seed_data import seed_database
from app.database import SessionLocal

if __name__ == '__main__':
    print("[INFO] Initializing BusinessIntelligence.ai database...")
    db = SessionLocal()
    try:
        seed_database(db)
        print("[SUCCESS] Database initialized and populated with 90-day time-series and demo scenarios.")
    finally:
        db.close()

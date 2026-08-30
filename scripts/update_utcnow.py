import os

files_to_update = [
    "backend/app/api/analysis.py",
    "backend/app/api/kpis.py",
    "backend/app/core/audit.py",
    "backend/app/services/action_engine.py",
    "backend/app/services/feedback_engine.py",
    "backend/app/services/seed_data.py",
    "backend/app/services/telemetry_service.py",
    "backend/app/models/data_sources.py",
    "backend/app/models/kpi.py",
    "backend/app/models/actions.py",
    "backend/app/models/feedback.py",
    "backend/app/models/telemetry.py",
    "backend/app/tests/test_contribution_analysis.py",
    "backend/app/tests/test_kpi_calculations.py",
    "backend/app/tests/test_materiality_and_anomaly.py",
]

for file_path in files_to_update:
    if os.path.exists(file_path):
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()

        # Add import if needed
        if "from app.core.utils import utc_now" not in content:
            if "from datetime import datetime" in content:
                content = content.replace("from datetime import datetime", "from datetime import datetime\nfrom app.core.utils import utc_now")
            else:
                content = "from app.core.utils import utc_now\n" + content

        content = content.replace("datetime.utcnow()", "utc_now()")
        content = content.replace("default=datetime.utcnow", "default=utc_now")

        with open(file_path, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Updated {file_path}")

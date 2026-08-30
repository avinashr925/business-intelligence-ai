"""
Common Date and Utility Helpers
"""
from datetime import datetime, timezone, timedelta


def utc_now() -> datetime:
    """Returns current naive UTC datetime without Python 3.13 deprecation warnings."""
    return datetime.now(timezone.utc).replace(tzinfo=None)

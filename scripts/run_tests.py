"""
Comprehensive Test Suite Runner for BusinessIntelligence.ai
"""
import sys
import os
import pytest

backend_path = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend'))
if backend_path not in sys.path:
    sys.path.insert(0, backend_path)

if __name__ == '__main__':
    print("=" * 70)
    print("BUSINESSINTELLIGENCE.AI — ROUND 2 COMPREHENSIVE TEST RUNNER")
    print("=" * 70)
    tests_dir = os.path.join(backend_path, 'app', 'tests')
    exit_code = pytest.main(['-v', tests_dir])
    sys.exit(exit_code)

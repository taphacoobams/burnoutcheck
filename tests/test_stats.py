import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.main import app


@pytest.fixture
def client():
    return TestClient(app)


def test_stats_endpoint(client):
    r = client.get("/stats")
    assert r.status_code == 200
    data = r.json()
    assert "total_employees" in data
    assert data["total_employees"] > 0
    assert len(data["risk_distribution"]) == 3

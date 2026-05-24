import sys
from pathlib import Path
from unittest.mock import MagicMock, patch

import pytest
from fastapi.testclient import TestClient

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.main import app
from app.schemas.response_schema import FactorImpact, PredictResponse


@pytest.fixture
def client():
    return TestClient(app)


def test_root(client):
    r = client.get("/")
    assert r.status_code == 200
    assert r.json()["app"] == "BurnoutCheck"


def test_health(client):
    r = client.get("/health")
    assert r.status_code == 200
    assert "status" in r.json()


@patch("app.routes.predict.artifacts_ready", return_value=True)
@patch("app.services.prediction_service.PredictionService.predict_and_save")
def test_predict_mock(mock_predict, mock_ready, client):
    mock_predict.return_value = PredictResponse(
        risk_category="Low Risk",
        risk_score=0.25,
        confidence=0.9,
        burn_rate_estimate=0.2,
        top_factors=[FactorImpact(feature="Fatigue mentale", impact=0.1, direction="decreases")],
        recommendations=["Test rec"],
        message="OK",
        wellbeing_score=72,
    )
    payload = {
        "gender": "Female",
        "company_type": "Product",
        "wfh_setup": "Yes",
        "designation": "Manager",
        "resource_allocation": 5,
        "mental_fatigue_score": 4,
        "tenure_years": 2,
    }
    r = client.post("/predict", json=payload)
    assert r.status_code == 200
    assert r.json()["risk_category"] == "Low Risk"

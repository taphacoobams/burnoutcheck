import sys
from pathlib import Path

import pandas as pd
import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "backend"))

from app.schemas.request_schema import PredictRequest
from app.services.preprocessing_service import PreprocessingService


@pytest.fixture
def sample_request():
    return PredictRequest(
        gender="Male",
        company_type="Service",
        wfh_setup="Yes",
        designation="Staff",
        resource_allocation=6.0,
        mental_fatigue_score=5.5,
        tenure_years=3.0,
    )


def test_request_to_dataframe(sample_request):
    svc = PreprocessingService()
    df = svc.request_to_dataframe(sample_request)
    assert df.shape == (1, 7)
    assert df["Gender"].iloc[0] == "Male"

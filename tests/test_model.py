from pathlib import Path

import joblib
import pytest

ROOT = Path(__file__).resolve().parents[1]
MODEL_DIR = ROOT / "models"


@pytest.mark.skipif(not (MODEL_DIR / "burnout_model.pkl").exists(), reason="Model not trained")
def test_model_artifacts_exist():
    assert (MODEL_DIR / "scaler.pkl").exists()
    assert (MODEL_DIR / "encoder.pkl").exists()
    assert (MODEL_DIR / "features.pkl").exists()


@pytest.mark.skipif(not (MODEL_DIR / "burnout_model.pkl").exists(), reason="Model not trained")
def test_model_predicts():
    model = joblib.load(MODEL_DIR / "burnout_model.pkl")
    features = joblib.load(MODEL_DIR / "features.pkl")
    assert hasattr(model, "predict")
    assert len(features) == 7

from functools import lru_cache
from pathlib import Path

import joblib

from app.config.settings import get_settings


@lru_cache
def load_artifacts():
    settings = get_settings()
    paths = settings.model_paths()
    model = joblib.load(paths["model_path"])
    scaler = joblib.load(paths["scaler_path"])
    encoders = joblib.load(paths["encoder_path"])
    features = joblib.load(paths["features_path"])
    return model, scaler, encoders, features


def artifacts_ready() -> bool:
    paths = get_settings().model_paths().values()
    return all(p.exists() for p in paths)

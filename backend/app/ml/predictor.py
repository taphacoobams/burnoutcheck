import json
from pathlib import Path

import numpy as np

from app.ml.shap_explainer import ShapExplainer
from app.schemas.request_schema import PredictRequest
from app.schemas.response_schema import FactorImpact, PredictResponse
from app.services.preprocessing_service import PreprocessingService
from app.services.recommendation_service import RecommendationService
from app.utils.helpers import compute_wellbeing_score, estimate_burn_rate
from app.utils.model_loader import load_artifacts

ROOT = Path(__file__).resolve().parents[3]
RISK_ORDER = ["Low Risk", "Medium Risk", "High Risk"]


class BurnoutPredictor:
    def __init__(self):
        self.preprocessor = PreprocessingService()
        self.recommender = RecommendationService()
        self.explainer = ShapExplainer()
        self._model_type = self._detect_model_type()

    def _detect_model_type(self) -> str:
        meta_path = ROOT / "models" / "model_metadata.json"
        if meta_path.exists():
            meta = json.loads(meta_path.read_text())
            name = meta.get("best_model", "")
            if "catboost" in name:
                return "catboost"
        return "sklearn"

    def predict(self, payload: PredictRequest) -> PredictResponse:
        model, scaler, encoders, features = load_artifacts()
        df = self.preprocessor.request_to_dataframe(payload)
        X = self.preprocessor.encode(df, encoders, features)
        X_arr = self.preprocessor.scale(X, scaler, self._model_type)

        if hasattr(model, "predict_proba"):
            proba = model.predict_proba(X_arr)
            idx = int(np.argmax(proba[0]))
            confidence = float(proba[0][idx])
            class_id = int(model.classes_[idx])
        else:
            class_id = int(model.predict(X_arr)[0])
            confidence = 0.75

        if "risk_class" in encoders:
            risk_category = encoders["risk_class"].inverse_transform([class_id])[0]
        else:
            risk_category = str(class_id)

        row_for_shap = X.values[0]
        raw_impacts = self.explainer.explain(row_for_shap, list(features), risk_category)
        top_factors = [
            FactorImpact(feature=f, impact=imp, direction=dir_)
            for f, imp, dir_ in raw_impacts
        ]

        recommendations = self.recommender.generate(payload, risk_category, top_factors)
        risk_score = round(confidence * {"Low Risk": 0.25, "Medium Risk": 0.55, "High Risk": 0.85}.get(risk_category, 0.5), 3)
        burn_rate = estimate_burn_rate(risk_category, confidence)
        wellbeing = compute_wellbeing_score(
            burn_rate,
            payload.mental_fatigue_score,
            payload.overtime_hours_per_week,
        )

        messages = {
            "Low Risk": "Votre profil indique un risque de burnout faible. Continuez à protéger votre équilibre.",
            "Medium Risk": "Attention : certains signaux suggèrent une fatigue accumulée. Agissez préventivement.",
            "High Risk": "Risque élevé détecté. Des actions concrètes sont recommandées rapidement.",
        }

        return PredictResponse(
            risk_category=risk_category,
            risk_score=risk_score,
            confidence=round(confidence, 3),
            burn_rate_estimate=burn_rate,
            top_factors=top_factors,
            recommendations=recommendations,
            message=messages.get(risk_category, ""),
            wellbeing_score=wellbeing,
        )

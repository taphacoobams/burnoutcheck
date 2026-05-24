import numpy as np
import pandas as pd

from app.schemas.request_schema import PredictRequest

FEATURE_MAP = {
    "gender": "Gender",
    "company_type": "Company Type",
    "wfh_setup": "WFH Setup Available",
    "designation": "Designation",
    "resource_allocation": "Resource Allocation",
    "mental_fatigue_score": "Mental Fatigue Score",
    "tenure_years": "Tenure Years",
}


class PreprocessingService:
    def request_to_dataframe(self, payload: PredictRequest) -> pd.DataFrame:
        row = {
            "Gender": payload.gender,
            "Company Type": payload.company_type,
            "WFH Setup Available": payload.wfh_setup,
            "Designation": payload.designation,
            "Resource Allocation": payload.resource_allocation,
            "Mental Fatigue Score": payload.mental_fatigue_score,
            "Tenure Years": payload.tenure_years,
        }
        return pd.DataFrame([row])

    def encode(self, df: pd.DataFrame, encoders: dict, feature_columns: list[str]) -> pd.DataFrame:
        out = df.copy()
        for col in ["Gender", "Company Type", "WFH Setup Available", "Designation"]:
            le = encoders[col]
            val = str(out[col].iloc[0])
            if val not in le.classes_:
                val = le.classes_[0]
            out[col] = le.transform([val])
        return out[feature_columns]

    def scale(self, X: pd.DataFrame, scaler, model_type: str) -> np.ndarray:
        if model_type == "catboost":
            return X.values
        return scaler.transform(X)

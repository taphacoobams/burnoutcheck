import json

from sqlalchemy.orm import Session

from app.database.models import PredictionRecord
from app.ml.predictor import BurnoutPredictor
from app.schemas.request_schema import PredictRequest
from app.schemas.response_schema import PredictResponse


class PredictionService:
    def __init__(self):
        self.predictor = BurnoutPredictor()

    def predict_and_save(self, payload: PredictRequest, db: Session) -> PredictResponse:
        result = self.predictor.predict(payload)

        record = PredictionRecord(
            gender=payload.gender,
            company_type=payload.company_type,
            wfh_setup=payload.wfh_setup,
            designation=payload.designation,
            resource_allocation=payload.resource_allocation,
            mental_fatigue_score=payload.mental_fatigue_score,
            tenure_years=payload.tenure_years,
            risk_category=result.risk_category,
            risk_score=result.risk_score,
            confidence=result.confidence,
            top_factors=json.dumps([f.model_dump() for f in result.top_factors]),
            recommendations=json.dumps(result.recommendations),
        )
        db.add(record)
        db.commit()
        db.refresh(record)

        return result

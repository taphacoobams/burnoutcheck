from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.schemas.request_schema import PredictRequest
from app.schemas.response_schema import PredictResponse
from app.services.prediction_service import PredictionService
from app.utils.model_loader import artifacts_ready

router = APIRouter(tags=["predict"])
_service: PredictionService | None = None


def get_prediction_service() -> PredictionService:
    global _service
    if _service is None:
        _service = PredictionService()
    return _service


@router.post("/predict", response_model=PredictResponse)
def predict(
    payload: PredictRequest,
    db: Session = Depends(get_db),
    service: PredictionService = Depends(get_prediction_service),
):
    if not artifacts_ready():
        raise HTTPException(
            status_code=503,
            detail="ML model not loaded. Run scripts/train_model.py first.",
        )
    return service.predict_and_save(payload, db)

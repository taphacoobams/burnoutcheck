from fastapi import APIRouter

from app.utils.model_loader import artifacts_ready

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": artifacts_ready(),
        "service": "BurnoutCheck API",
    }

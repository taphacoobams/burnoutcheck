from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.schemas.stats_schema import DashboardStats
from app.services.stats_service import StatsService

router = APIRouter(tags=["stats"])
_service = StatsService()


@router.get("/stats", response_model=DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    return _service.get_dashboard_stats(db)

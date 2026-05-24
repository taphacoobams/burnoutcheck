from datetime import datetime

from sqlalchemy import Column, DateTime, Float, Integer, String, Text

from app.database.connection import Base


class PredictionRecord(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    gender = Column(String(20))
    company_type = Column(String(50))
    wfh_setup = Column(String(10))
    designation = Column(String(50))
    resource_allocation = Column(Float)
    mental_fatigue_score = Column(Float)
    tenure_years = Column(Float)

    risk_category = Column(String(30))
    risk_score = Column(Float)
    confidence = Column(Float)
    top_factors = Column(Text)
    recommendations = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

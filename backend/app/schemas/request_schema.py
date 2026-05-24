from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    gender: str = Field(..., examples=["Male", "Female"])
    company_type: str = Field(..., examples=["Service", "Product"])
    wfh_setup: str = Field(..., examples=["Yes", "No"])
    designation: str = Field(..., examples=["Worker", "Staff", "Manager", "Executive"])
    resource_allocation: float = Field(..., ge=1, le=10)
    mental_fatigue_score: float = Field(..., ge=0, le=10)
    tenure_years: float = Field(default=3.0, ge=0, le=30)
    wfh_days_per_week: float | None = Field(default=None, ge=0, le=5)
    overtime_hours_per_week: float | None = Field(default=None, ge=0, le=40)

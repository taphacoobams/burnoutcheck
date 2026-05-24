from pydantic import BaseModel


class FactorImpact(BaseModel):
    feature: str
    impact: float
    direction: str


class PredictResponse(BaseModel):
    risk_category: str
    risk_score: float
    confidence: float
    burn_rate_estimate: float
    top_factors: list[FactorImpact]
    recommendations: list[str]
    message: str
    wellbeing_score: int

from pydantic import BaseModel


class RiskDistributionItem(BaseModel):
    label: str
    count: int
    percentage: float


class WfhComparisonItem(BaseModel):
    wfh: str
    avg_burn_rate: float
    count: int


class ModelMetricsSummary(BaseModel):
    best_model: str
    f1_score: float
    roc_auc: float
    accuracy: float


class DashboardStats(BaseModel):
    total_employees: int
    avg_burn_rate: float
    avg_mental_fatigue: float
    avg_resource_allocation: float
    avg_tenure_years: float | None = None
    wfh_available_pct: float
    risk_distribution: list[RiskDistributionItem]
    wfh_comparison: list[WfhComparisonItem]
    fatigue_by_risk: dict[str, float]
    model_metrics: ModelMetricsSummary | None
    total_predictions: int

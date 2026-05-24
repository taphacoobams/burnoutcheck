from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path

import pandas as pd
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.config.settings import get_settings
from app.database.models import PredictionRecord
from app.schemas.stats_schema import (
    DashboardStats,
    ModelMetricsSummary,
    RiskDistributionItem,
    WfhComparisonItem,
)

ROOT = Path(__file__).resolve().parents[3]
RISK_BINS = [0.0, 0.3, 0.7, 1.01]
RISK_LABELS = ["Low Risk", "Medium Risk", "High Risk"]


@lru_cache(maxsize=1)
def _load_dataset() -> pd.DataFrame:
    settings = get_settings()
    for path in (
        ROOT / "data/processed/cleaned_data.csv",
        ROOT / "data/raw/burnout_dataset.csv",
        ROOT / "data/raw/train.csv",
    ):
        if path.exists():
            df = pd.read_csv(path)
            if "Burn Rate" not in df.columns:
                continue
            df["Burn Rate"] = pd.to_numeric(df["Burn Rate"], errors="coerce")
            df = df.dropna(subset=["Burn Rate"])
            if "Mental Fatigue Score" in df.columns:
                df["Mental Fatigue Score"] = pd.to_numeric(
                    df["Mental Fatigue Score"], errors="coerce"
                )
            if "Resource Allocation" in df.columns:
                df["Resource Allocation"] = pd.to_numeric(
                    df["Resource Allocation"], errors="coerce"
                )
            if "WFH Setup Available" in df.columns:
                df["WFH Setup Available"] = df["WFH Setup Available"].fillna("No")
            if "Tenure Years" not in df.columns and "Date of Joining" in df.columns:
                df["Date of Joining"] = pd.to_datetime(df["Date of Joining"], errors="coerce")
                ref = pd.Timestamp("2023-01-01")
                df["Tenure Years"] = ((ref - df["Date of Joining"]).dt.days / 365.25).clip(0, 30)
            df["risk_class"] = pd.cut(
                df["Burn Rate"],
                bins=RISK_BINS,
                labels=RISK_LABELS,
                include_lowest=True,
            )
            return df
    return pd.DataFrame()


def _model_metrics() -> ModelMetricsSummary | None:
    meta_path = ROOT / "models" / "model_metadata.json"
    if not meta_path.exists():
        return None
    meta = json.loads(meta_path.read_text())
    best = meta.get("best_model", "")
    m = meta.get("metrics", {}).get(best, {})
    if not m:
        return None
    return ModelMetricsSummary(
        best_model=best,
        f1_score=float(m.get("f1", 0)),
        roc_auc=float(m.get("roc_auc", 0)),
        accuracy=float(m.get("accuracy", 0)),
    )


class StatsService:
    def get_dashboard_stats(self, db: Session | None = None) -> DashboardStats:
        df = _load_dataset()
        total_predictions = 0
        if db is not None:
            total_predictions = db.query(func.count(PredictionRecord.id)).scalar() or 0

        if df.empty:
            return DashboardStats(
                total_employees=0,
                avg_burn_rate=0.0,
                avg_mental_fatigue=0.0,
                avg_resource_allocation=0.0,
                wfh_available_pct=0.0,
                risk_distribution=[],
                wfh_comparison=[],
                fatigue_by_risk={},
                model_metrics=_model_metrics(),
                total_predictions=total_predictions,
            )

        n = len(df)
        risk_counts = df["risk_class"].value_counts()
        risk_distribution = [
            RiskDistributionItem(
                label=label,
                count=int(risk_counts.get(label, 0)),
                percentage=round(100 * risk_counts.get(label, 0) / n, 1),
            )
            for label in RISK_LABELS
        ]

        wfh_rows = []
        for wfh_val in ["Yes", "No"]:
            subset = df[df["WFH Setup Available"] == wfh_val]
            if len(subset) == 0:
                continue
            wfh_rows.append(
                WfhComparisonItem(
                    wfh=wfh_val,
                    avg_burn_rate=round(float(subset["Burn Rate"].mean()), 3),
                    count=len(subset),
                )
            )

        fatigue_by_risk = {}
        if "Mental Fatigue Score" in df.columns:
            for label in RISK_LABELS:
                subset = df[df["risk_class"] == label]["Mental Fatigue Score"].dropna()
                if len(subset):
                    fatigue_by_risk[label] = round(float(subset.mean()), 2)

        wfh_yes = (df["WFH Setup Available"] == "Yes").sum() if "WFH Setup Available" in df.columns else 0

        avg_tenure = None
        if "Tenure Years" in df.columns:
            avg_tenure = round(float(df["Tenure Years"].mean()), 1)

        return DashboardStats(
            total_employees=n,
            avg_burn_rate=round(float(df["Burn Rate"].mean()), 3),
            avg_mental_fatigue=round(
                float(df["Mental Fatigue Score"].mean()) if "Mental Fatigue Score" in df else 0, 2
            ),
            avg_resource_allocation=round(
                float(df["Resource Allocation"].mean()) if "Resource Allocation" in df else 0, 2
            ),
            avg_tenure_years=avg_tenure,
            wfh_available_pct=round(100 * wfh_yes / n, 1),
            risk_distribution=risk_distribution,
            wfh_comparison=wfh_rows,
            fatigue_by_risk=fatigue_by_risk,
            model_metrics=_model_metrics(),
            total_predictions=total_predictions,
        )

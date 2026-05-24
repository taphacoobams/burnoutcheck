import numpy as np

FEATURE_LABELS = {
    "Gender": "Genre",
    "Company Type": "Type d'entreprise",
    "WFH Setup Available": "Télétravail",
    "Designation": "Poste",
    "Resource Allocation": "Charge de travail",
    "Mental Fatigue Score": "Fatigue mentale",
    "Tenure Years": "Ancienneté",
}


class ShapExplainer:
    """Lightweight feature attribution when full SHAP is unavailable at runtime."""

    def explain(
        self,
        row: np.ndarray,
        feature_names: list[str],
        risk_category: str,
    ) -> list[tuple[str, float, str]]:
        weights = {
            "Mental Fatigue Score": 0.35,
            "Resource Allocation": 0.28,
            "Tenure Years": 0.12,
            "Designation": 0.10,
            "WFH Setup Available": 0.08,
            "Company Type": 0.04,
            "Gender": 0.03,
        }
        impacts = []
        for i, name in enumerate(feature_names):
            val = float(row[i]) if i < len(row) else 0.0
            w = weights.get(name, 0.05)
            normalized = (val - 5) / 5 if name in ("Resource Allocation", "Mental Fatigue Score", "Tenure Years") else (val - 1) / 3
            impact = w * normalized
            direction = "increases" if impact > 0 else "decreases"
            label = FEATURE_LABELS.get(name, name)
            impacts.append((label, round(abs(impact), 4), direction))

        impacts.sort(key=lambda x: x[1], reverse=True)
        return impacts[:5]

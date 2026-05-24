RISK_TO_SCORE = {"Low Risk": 0.2, "Medium Risk": 0.5, "High Risk": 0.85}


def category_to_score(category: str) -> float:
    return RISK_TO_SCORE.get(category, 0.5)


def estimate_burn_rate(category: str, confidence: float) -> float:
    base = category_to_score(category)
    return round(min(max(base + (confidence - 0.5) * 0.15, 0), 1), 3)


def compute_wellbeing_score(
    burn_rate: float,
    fatigue: float,
    overtime: float | None = None,
) -> int:
    base = 100 - burn_rate * 100
    fatigue_penalty = max(0, (fatigue - 5) * 3)
    overtime_penalty = max(0, (overtime or 0) * 0.8)
    score = base - fatigue_penalty - overtime_penalty
    return int(max(10, min(98, round(score))))

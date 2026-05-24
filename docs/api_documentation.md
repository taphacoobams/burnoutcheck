# API Documentation

Base URL (local): `http://localhost:8000`  
Production: `https://api.burnoutcheck.com`

## Endpoints

### `GET /`

Informations sur l'API.

### `GET /stats`

Statistiques agrégées pour le dashboard (dataset + métriques modèle).

```json
{
  "total_employees": 21626,
  "avg_burn_rate": 0.452,
  "risk_distribution": [{ "label": "Low Risk", "count": 5000, "percentage": 23.1 }],
  "model_metrics": { "best_model": "xgboost", "f1_score": 0.9, "roc_auc": 0.97, "accuracy": 0.9 }
}
```

### `GET /health`

```json
{
  "status": "healthy",
  "model_loaded": true,
  "service": "BurnoutCheck API"
}
```

### `POST /predict`

**Body**

```json
{
  "gender": "Male",
  "company_type": "Service",
  "wfh_setup": "Yes",
  "designation": "Staff",
  "resource_allocation": 6.0,
  "mental_fatigue_score": 5.5,
  "tenure_years": 3.0
}
```

**Response**

```json
{
  "risk_category": "Medium Risk",
  "risk_score": 0.55,
  "confidence": 0.82,
  "burn_rate_estimate": 0.52,
  "top_factors": [
    { "feature": "Fatigue mentale", "impact": 0.12, "direction": "increases" }
  ],
  "recommendations": ["..."],
  "message": "..."
}
```

Swagger UI : `/docs`

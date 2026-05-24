# Architecture BurnoutCheck

## Vue d'ensemble

```
┌─────────────────┐     HTTPS      ┌──────────────────┐
│  React (Vercel) │ ──────────────►│  Nginx (VPS)     │
└─────────────────┘                └────────┬─────────┘
                                            │
                                   ┌────────▼─────────┐
                                   │ FastAPI (Docker) │
                                   └────────┬─────────┘
                                            │
                          ┌─────────────────┼─────────────────┐
                          ▼                 ▼                 ▼
                   ┌──────────┐    ┌────────────┐   ┌─────────────┐
                   │ ML Model │    │ Preprocessor │   │ Neon Postgres│
                   │  .pkl    │    │ + SHAP       │   │ predictions  │
                   └──────────┘    └────────────┘   └─────────────┘
```

## Flux utilisateur

1. Landing → Questionnaire (7 champs)
2. `POST /predict` → preprocessing → inference → SHAP-lite → DB
3. Résultats : catégorie, score, facteurs, recommandations

## Classification du risque

| Burn Rate | Catégorie   |
|-----------|-------------|
| 0.0 – 0.3 | Low Risk    |
| 0.3 – 0.7 | Medium Risk |
| 0.7+      | High Risk   |

## ML Pipeline

- Nettoyage : NA, outliers IQR, tenure depuis date
- Encodage : LabelEncoder par colonne catégorielle
- Modèles : LR, RF, XGBoost, CatBoost
- Sélection : F1 weighted + CV 5-fold

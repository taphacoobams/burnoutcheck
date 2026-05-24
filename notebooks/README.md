# Notebooks

Exécutez les scripts équivalents ou ouvrez les notebooks Jupyter dans cet ordre :

| # | Notebook | Script équivalent |
|---|----------|-------------------|
| 01 | `01_data_cleaning.ipynb` | `scripts/train_model.py` (étape clean) |
| 02 | `02_eda.ipynb` | `scripts/run_eda.py` |
| 03 | `03_feature_engineering.ipynb` | `scripts/train_model.py` |
| 04 | `04_model_training.ipynb` | `scripts/train_model.py` |
| 05 | `05_model_evaluation.ipynb` | voir `models/model_metadata.json` |
| 06 | `06_shap_analysis.ipynb` | `backend/app/ml/shap_explainer.py` |

Pour générer les notebooks depuis le pipeline :

```bash
jupyter notebook notebooks/
```

Placez le CSV Kaggle dans `data/raw/burnout_dataset.csv` avant l'entraînement.

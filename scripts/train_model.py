"""
End-to-end ML pipeline: cleaning, training, evaluation, artifact export.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import joblib
import numpy as np
import pandas as pd
from catboost import CatBoostClassifier
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    f1_score,
    precision_score,
    recall_score,
    roc_auc_score,
)
from sklearn.model_selection import GridSearchCV, cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import LabelEncoder, StandardScaler
from xgboost import XGBClassifier

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

RISK_BINS = [0.0, 0.3, 0.7, 1.01]
RISK_LABELS = ["Low Risk", "Medium Risk", "High Risk"]

CATEGORICAL = ["Gender", "Company Type", "WFH Setup Available", "Designation"]
NUMERIC = ["Resource Allocation", "Mental Fatigue Score", "Tenure Years"]
FEATURE_COLUMNS = CATEGORICAL + NUMERIC


def burn_rate_to_risk(rate: float) -> str:
    if rate < 0.3:
        return "Low Risk"
    if rate < 0.7:
        return "Medium Risk"
    return "High Risk"


def load_and_clean(path: Path) -> pd.DataFrame:
    df = pd.read_csv(path)
    if "Employee ID" in df.columns:
        df = df.drop(columns=["Employee ID"])

    df["Date of Joining"] = pd.to_datetime(df["Date of Joining"], errors="coerce")
    ref = pd.Timestamp("2023-01-01")
    df["Tenure Years"] = ((ref - df["Date of Joining"]).dt.days / 365.25).clip(0, 30)
    df = df.drop(columns=["Date of Joining"])

    if df["Designation"].dtype in (np.float64, np.int64):
        des_map = {
            0.0: "Worker",
            1.0: "Staff",
            2.0: "Manager",
            3.0: "Executive",
        }
        df["Designation"] = df["Designation"].map(des_map).fillna("Staff")
    df["Designation"] = df["Designation"].astype(str)

    for col in NUMERIC + ["Burn Rate"]:
        if col in df.columns:
            df[col] = pd.to_numeric(df[col], errors="coerce")

    df = df.dropna(subset=["Burn Rate"])
    for col in NUMERIC:
        df[col] = df[col].fillna(df[col].median())

    for col in CATEGORICAL:
        df[col] = df[col].fillna(df[col].mode().iloc[0])

    # Outlier clipping (IQR)
    for col in ["Resource Allocation", "Mental Fatigue Score", "Burn Rate"]:
        q1, q3 = df[col].quantile(0.25), df[col].quantile(0.75)
        iqr = q3 - q1
        df[col] = df[col].clip(q1 - 1.5 * iqr, q3 + 1.5 * iqr)

    df["risk_class"] = pd.cut(
        df["Burn Rate"],
        bins=RISK_BINS,
        labels=RISK_LABELS,
        include_lowest=True,
    )
    return df


def encode_features(df: pd.DataFrame) -> tuple[pd.DataFrame, dict]:
    encoders: dict = {}
    out = df.copy()
    for col in CATEGORICAL:
        le = LabelEncoder()
        out[col] = le.fit_transform(out[col].astype(str))
        encoders[col] = le
    return out, encoders


def train() -> None:
    raw_dir = ROOT / "data/raw"
    train_csv = raw_dir / "train.csv"
    raw_path = raw_dir / "burnout_dataset.csv"
    if train_csv.exists():
        import shutil

        shutil.copy(train_csv, raw_path)
        print(f"Using Kaggle train.csv -> {raw_path}")
    elif not raw_path.exists():
        from scripts.generate_sample_data import generate

        raw_path.parent.mkdir(parents=True, exist_ok=True)
        generate().to_csv(raw_path, index=False)
        print(f"Generated sample data at {raw_path}")

    df = load_and_clean(raw_path)
    processed_path = ROOT / "data/processed/cleaned_data.csv"
    processed_path.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(processed_path, index=False)

    encoded, encoders = encode_features(df)
    X = encoded[FEATURE_COLUMNS]
    y_le = LabelEncoder()
    y = y_le.fit_transform(encoded["risk_class"].astype(str))
    encoders["risk_class"] = y_le

    stratify = y if len(np.unique(y)) > 1 else None
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=stratify
    )

    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)

    models = {
        "logistic_regression": LogisticRegression(max_iter=1000, random_state=42),
        "random_forest": RandomForestClassifier(n_estimators=200, random_state=42),
        "xgboost": XGBClassifier(
            n_estimators=200,
            max_depth=6,
            learning_rate=0.1,
            eval_metric="mlogloss",
            random_state=42,
        ),
        "catboost": CatBoostClassifier(
            iterations=200,
            depth=6,
            learning_rate=0.1,
            verbose=0,
            random_state=42,
        ),
    }

    metrics: dict = {}
    best_name = ""
    best_score = -1.0
    best_model = None

    for name, model in models.items():
        if name == "catboost":
            model.fit(X_train, y_train)
            preds = model.predict(X_test)
            proba = model.predict_proba(X_test)
        else:
            model.fit(X_train_s, y_train)
            preds = model.predict(X_test_s)
            proba = model.predict_proba(X_test_s)

        acc = accuracy_score(y_test, preds)
        prec = precision_score(y_test, preds, average="weighted", zero_division=0)
        rec = recall_score(y_test, preds, average="weighted", zero_division=0)
        f1 = f1_score(y_test, preds, average="weighted", zero_division=0)
        try:
            auc = roc_auc_score(y_test, proba, multi_class="ovr", average="weighted")
        except ValueError:
            auc = 0.0

        cv = cross_val_score(
            model,
            X_train_s if name != "catboost" else X_train,
            y_train,
            cv=5,
            scoring="f1_weighted",
        )

        target_names = list(y_le.classes_)
        metrics[name] = {
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1": round(f1, 4),
            "roc_auc": round(float(auc), 4),
            "cv_f1_mean": round(float(cv.mean()), 4),
            "classification_report": classification_report(
                y_test, preds, target_names=target_names
            ),
        }

        if f1 > best_score:
            best_score = f1
            best_name = name
            best_model = model

    # Hyperparameter tuning on best XGBoost if it wins, else keep best
    if best_name == "xgboost":
        param_grid = {
            "max_depth": [4, 6, 8],
            "learning_rate": [0.05, 0.1],
            "n_estimators": [150, 250],
        }
        grid = GridSearchCV(
            XGBClassifier(eval_metric="mlogloss", random_state=42),
            param_grid,
            cv=3,
            scoring="f1_weighted",
            n_jobs=-1,
        )
        grid.fit(X_train_s, y_train)
        best_model = grid.best_estimator_
        metrics["xgboost_tuned"] = grid.best_params_

    models_dir = ROOT / "models"
    models_dir.mkdir(exist_ok=True)
    joblib.dump(best_model, models_dir / "burnout_model.pkl")
    joblib.dump(scaler, models_dir / "scaler.pkl")
    joblib.dump(encoders, models_dir / "encoder.pkl")
    joblib.dump(FEATURE_COLUMNS, models_dir / "features.pkl")

    meta = {
        "best_model": best_name,
        "feature_columns": FEATURE_COLUMNS,
        "risk_bins": RISK_BINS,
        "risk_labels": RISK_LABELS,
        "metrics": metrics,
    }
    (models_dir / "model_metadata.json").write_text(json.dumps(meta, indent=2))
    print(f"Best model: {best_name} (F1={best_score:.4f})")
    print(json.dumps({k: {m: v for m, v in metrics[k].items() if m != "classification_report"} for k in metrics if k != "xgboost_tuned"}, indent=2))


if __name__ == "__main__":
    train()

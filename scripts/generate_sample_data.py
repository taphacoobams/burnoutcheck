"""
Generate synthetic employee burnout data matching the Kaggle dataset schema.
Replace data/raw/burnout_dataset.csv with the real Kaggle file when available.
"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import pandas as pd

DESIGNATIONS = ["Worker", "Staff", "Manager", "Executive"]
GENDERS = ["Male", "Female"]
COMPANY_TYPES = ["Service", "Product"]
WFH = ["Yes", "No"]


def generate(n_rows: int = 22750, seed: int = 42) -> pd.DataFrame:
    rng = np.random.default_rng(seed)
    n = n_rows

    designation = rng.choice(DESIGNATIONS, n, p=[0.35, 0.30, 0.25, 0.10])
    des_map = {"Worker": 1, "Staff": 2, "Manager": 3, "Executive": 4}
    des_num = np.array([des_map[d] for d in designation])

    gender = rng.choice(GENDERS, n, p=[0.55, 0.45])
    company = rng.choice(COMPANY_TYPES, n, p=[0.6, 0.4])
    wfh = rng.choice(WFH, n, p=[0.65, 0.35])

    resource = rng.normal(5.5, 2.0, n).clip(1, 10)
    fatigue = rng.normal(5.0, 2.5, n).clip(0, 10)

    wfh_boost = np.where(np.array(wfh) == "Yes", -0.08, 0.05)
    des_effect = (des_num - 2) * 0.04
    burn = (
        0.10 * (fatigue / 10)
        + 0.08 * (resource / 10)
        + des_effect
        + wfh_boost
        + rng.normal(0, 0.15, n)
    ).clip(0, 1)
    # Ensure balanced risk bands for ML training (replace with real Kaggle distribution)
    order = rng.permutation(n)
    t = n // 3
    burn[order[:t]] = rng.uniform(0.05, 0.28, t)
    burn[order[t : 2 * t]] = rng.uniform(0.35, 0.65, t)
    burn[order[2 * t :]] = rng.uniform(0.72, 0.98, n - 2 * t)

    dates = pd.date_range("2015-01-01", "2022-12-31", periods=n).tolist()
    rng.shuffle(dates)

    df = pd.DataFrame(
        {
            "Employee ID": [f"E{i:05d}" for i in range(n)],
            "Date of Joining": [d.strftime("%d-%m-%Y") for d in dates],
            "Gender": gender,
            "Company Type": company,
            "WFH Setup Available": wfh,
            "Designation": designation,
            "Resource Allocation": np.round(resource, 1),
            "Mental Fatigue Score": np.round(fatigue, 1),
            "Burn Rate": np.round(burn, 3),
        }
    )

    # Inject realistic missing values (~5%)
    for col in ["Resource Allocation", "Mental Fatigue Score", "Burn Rate"]:
        mask = rng.random(n) < 0.05
        df.loc[mask, col] = np.nan

    return df


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--rows", type=int, default=22750)
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("data/raw/burnout_dataset.csv"),
    )
    args = parser.parse_args()
    args.output.parent.mkdir(parents=True, exist_ok=True)
    df = generate(args.rows)
    df.to_csv(args.output, index=False)
    print(f"Wrote {len(df)} rows to {args.output}")


if __name__ == "__main__":
    main()

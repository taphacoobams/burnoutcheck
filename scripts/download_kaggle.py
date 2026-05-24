"""
Download the real Kaggle dataset (requires Kaggle API credentials).

Setup:
  pip install kaggle
  Place kaggle.json in ~/.kaggle/ (or %USERPROFILE%\\.kaggle\\ on Windows)

Usage:
  python scripts/download_kaggle.py

Equivalent bash:
  kaggle datasets download -d blurredmachine/are-your-employees-burning-out -p data/raw --unzip
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

OUTPUT = Path("data/raw/burnout_dataset.csv")
DATASET = "blurredmachine/are-your-employees-burning-out"


def main() -> None:
    out_dir = Path("data/raw")
    out_dir.mkdir(parents=True, exist_ok=True)
    cmd = [
        sys.executable,
        "-m",
        "kaggle",
        "datasets",
        "download",
        "-d",
        DATASET,
        "-p",
        str(out_dir),
        "--unzip",
    ]
    print("Running:", " ".join(cmd))
    subprocess.check_call(cmd)
    train = out_dir / "train.csv"
    if train.exists():
        import shutil

        shutil.copy(train, OUTPUT)
        print(f"Copied {train} -> {OUTPUT}")
        return
    print("Download complete. Expected train.csv in data/raw/")


if __name__ == "__main__":
    main()

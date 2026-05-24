"""Generate EDA plots for reports/ and notebooks reference."""
from pathlib import Path

import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data/processed/cleaned_data.csv"
OUT = ROOT / "reports"
OUT.mkdir(exist_ok=True)


def main():
    if not DATA.exists():
        print("Run train_model.py first to produce cleaned_data.csv")
        return
    df = pd.read_csv(DATA)
    sns.set_theme(style="darkgrid", palette="muted")

    fig, ax = plt.subplots(figsize=(8, 5))
    sns.histplot(df["Burn Rate"], kde=True, ax=ax, color="#7c3aed")
    ax.set_title("Distribution du Burn Rate")
    fig.savefig(OUT / "burn_rate_distribution.png", dpi=150, bbox_inches="tight")
    plt.close()

    num = ["Resource Allocation", "Mental Fatigue Score", "Tenure Years", "Burn Rate"]
    fig, ax = plt.subplots(figsize=(8, 6))
    sns.heatmap(df[num].corr(), annot=True, cmap="Purples", ax=ax)
    ax.set_title("Matrice de corrélation")
    fig.savefig(OUT / "correlation_heatmap.png", dpi=150, bbox_inches="tight")
    plt.close()

    fig, ax = plt.subplots(figsize=(10, 5))
    sns.boxplot(data=df, x="WFH Setup Available", y="Burn Rate", hue="Company Type", ax=ax)
    ax.set_title("Burn Rate vs télétravail")
    fig.savefig(OUT / "wfh_burnrate_boxplot.png", dpi=150, bbox_inches="tight")
    plt.close()

    print(f"Plots saved to {OUT}")


if __name__ == "__main__":
    main()

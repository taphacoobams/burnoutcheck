# BurnoutCheck

<p align="center">
  <strong>Plateforme health-tech IA — prédiction du risque de burnout professionnel</strong>
</p>

<p align="center">
  <a href="https://github.com/taphacoobams/burnoutcheck"><img src="https://img.shields.io/badge/GitHub-taphacoobams-181717?logo=github" /></a>
  <img src="https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/XGBoost-F1_0.90-7C3AED" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

<p align="center">
  <a href="https://taphacoobams.vercel.app/">Portfolio</a> ·
  <a href="https://www.linkedin.com/in/mmsambe/">LinkedIn</a> ·
  <a href="https://github.com/taphacoobams">GitHub</a>
</p>

---

BurnoutCheck est un **projet portfolio Full Stack Data/ML** développé par [Moustapha Sambe](https://github.com/taphacoobams).  
L’application permet d’évaluer le risque de burnout à partir d’habitudes de travail et de vie, avec un parcours utilisateur premium : dashboard analytique → questionnaire → résultats personnalisés.

> **Avertissement** — Outil informatif à visée éducative. Ne remplace pas un avis médical, psychologique ou RH.

---

## Aperçu

| Fonctionnalité | Description |
|----------------|-------------|
| Dashboard | Statistiques sur 22 000+ profils employés (dataset Kaggle) |
| Questionnaire | 7 critères + champs optionnels (télétravail, heures sup.) |
| Prédiction ML | Classification du risque (faible / modéré / élevé) |
| Indice bien-être | Score positif /100 en complément du risque |
| Comparaison | Vous vs moyenne du dataset + simulation précédente |
| Recommandations | Conseils personnalisés + actions concrètes |
| Explainable AI | Facteurs clés influençant le score |
| Mode clair / sombre | Interface accessible et portfolio-ready |

---

## Démo

| Service | URL |
|---------|-----|
| Frontend (local) | http://localhost:5173 |
| API (local) | http://localhost:8000 |
| Swagger UI | http://localhost:8000/docs |
| Production (à configurer) | Vercel + VPS — voir [déploiement](docs/deployment_guide.md) |

---

## Captures d’écran

| Page | Description |
|------|-------------|
| Accueil | Hero + cas d’usage |
| Dashboard | KPIs, répartition des risques, télétravail |
| Questionnaire | Curseurs avec libellés textuels |
| Résultats | Jauge, bien-être, profil, comparaisons |

> Ajoutez vos captures dans le dossier [`screenshots/`](screenshots/).

---

## Architecture

```
┌─────────────┐     HTTPS      ┌──────────────┐     ┌─────────────┐
│ React/Vite  │ ─────────────► │ FastAPI      │ ──► │ XGBoost     │
│  (Vercel)   │                │ (Docker/VPS) │     │  .pkl       │
└─────────────┘                └──────┬───────┘     └─────────────┘
                                      │
                                      ▼
                               ┌──────────────┐
                               │ Neon / SQLite│
                               │  predictions │
                               └──────────────┘
```

Documentation détaillée : [docs/architecture.md](docs/architecture.md)

---

## Stack technique

| Couche | Technologies |
|--------|----------------|
| **Data Science** | Pandas, NumPy, Scikit-learn, XGBoost, CatBoost, SHAP |
| **Backend** | FastAPI, Uvicorn, Pydantic, SQLAlchemy |
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, Axios |
| **Base de données** | PostgreSQL (Neon) / SQLite en dev |
| **Infra** | Docker, Nginx, Certbot, Vercel |

---

## Dataset

Source : [Kaggle — Are your employees burning out?](https://www.kaggle.com/datasets/blurredmachine/are-your-employees-burning-out)

- **~22 750** profils employés  
- Variables : genre, type d’entreprise, télétravail, poste, charge, fatigue mentale, burn rate  

**Classification du Burn Rate :**

| Burn Rate | Niveau de risque |
|-----------|------------------|
| 0.0 – 0.3 | Low Risk (faible) |
| 0.3 – 0.7 | Medium Risk (modéré) |
| ≥ 0.7 | High Risk (élevé) |

```bash
# Télécharger le dataset (credentials Kaggle requis)
pip install kaggle
python scripts/download_kaggle.py
```

---

## Résultats Machine Learning

Modèle retenu : **XGBoost** (comparaison LR, Random Forest, CatBoost, CV 5-fold)

| Métrique | Score |
|----------|-------|
| **F1-Score** | 0.90 |
| **ROC-AUC** | 0.97 |
| **Accuracy** | 0.90 |

Détails complets : [`models/model_metadata.json`](models/model_metadata.json)

---

## Installation

### Prérequis

- Python 3.11+
- Node.js 18+
- Git

### 1. Cloner le projet

```bash
git clone https://github.com/taphacoobams/burnoutcheck.git
cd burnoutcheck
```

### 2. Environnement Python

```bash
python -m venv .venv

# Windows
.\.venv\Scripts\activate

# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
pip install -r backend/requirements.txt
pip install pytest httpx
```

### 3. Données & entraînement

```bash
# Option A — Dataset Kaggle (recommandé)
python scripts/download_kaggle.py

# Option B — Données synthétiques (démo)
python scripts/generate_sample_data.py

# Pipeline ML
python scripts/train_model.py
python scripts/run_eda.py
```

### 4. Configuration

```bash
cp .env.example .env
# Éditer .env si besoin (DATABASE_URL, ALLOWED_ORIGINS, etc.)
```

### 5. Lancer l’API

```bash
cd backend
# Windows PowerShell
$env:PYTHONPATH="."
..\.\.venv\Scripts\uvicorn app.main:app --reload --port 8000

# macOS / Linux
PYTHONPATH=. uvicorn app.main:app --reload --port 8000
```

### 6. Lancer le frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Ouvrir **http://localhost:5173**

---

## API

### Endpoints principaux

| Méthode | Route | Description |
|---------|-------|-------------|
| `GET` | `/` | Infos API |
| `GET` | `/health` | Santé + modèle chargé |
| `GET` | `/stats` | Statistiques dashboard |
| `POST` | `/predict` | Prédiction burnout |

### Exemple `POST /predict`

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "gender": "Female",
    "company_type": "Service",
    "wfh_setup": "Yes",
    "designation": "Manager",
    "resource_allocation": 7,
    "mental_fatigue_score": 6,
    "tenure_years": 4,
    "wfh_days_per_week": 3,
    "overtime_hours_per_week": 2
  }'
```

Réponse (extrait) :

```json
{
  "risk_category": "Medium Risk",
  "wellbeing_score": 58,
  "burn_rate_estimate": 0.52,
  "recommendations": ["..."],
  "top_factors": [...]
}
```

Documentation : [docs/api_documentation.md](docs/api_documentation.md) · Swagger : `/docs`

---

## Tests

```bash
# Depuis la racine du projet
$env:PYTHONPATH="backend"   # Windows
PYTHONPATH=backend          # macOS/Linux

pytest tests/ -v
```

---

## Docker

```bash
cp .env.example .env
docker compose up --build
```

API disponible sur **http://localhost:8000**

---

## Déploiement

| Composant | Plateforme |
|-----------|------------|
| Frontend | [Vercel](https://vercel.com) — root `frontend/`, `VITE_API_URL` |
| Backend | VPS (Hostinger) — Docker + Nginx + SSL |
| Database | [Neon PostgreSQL](https://neon.tech) |

Guide pas à pas : [docs/deployment_guide.md](docs/deployment_guide.md)

---

## Structure du projet

```
burnoutcheck/
├── backend/                 # API FastAPI
│   └── app/
│       ├── routes/          # health, stats, predict
│       ├── services/        # ML, recommandations
│       ├── ml/              # prédicteur, SHAP
│       └── database/        # SQLAlchemy models
├── frontend/                # React + Vite
│   └── src/
│       ├── pages/           # Home, Dashboard, Questionnaire, Result, FAQ
│       └── components/
├── data/
│   ├── raw/                 # train.csv (Kaggle)
│   └── processed/
├── models/                  # burnout_model.pkl, metadata
├── scripts/                 # train, EDA, download
├── deployment/              # Docker prod, Nginx, SSL
├── tests/
├── docs/
└── notebooks/
```

---

## Parcours utilisateur

```
Accueil → Dashboard → Évaluation → Résultats
   1          2            3           4
```

- Fil d’Ariane visible sur tout le parcours  
- FAQ + ressources d’aide (3114, ANXIété, etc.)  
- Bouton « Refaire une simulation » avec comparaison  

---

## Auteur

**Moustapha Sambe**

- GitHub : [@taphacoobams](https://github.com/taphacoobams)
- LinkedIn : [linkedin.com/in/mmsambe](https://www.linkedin.com/in/mmsambe/)
- Portfolio : [taphacoobams.vercel.app](https://taphacoobams.vercel.app/)
- Email : moustaphasamb719@gmail.com

Contenu LinkedIn / CV : [docs/linkedin_cv.md](docs/linkedin_cv.md)

---

## Licence

Ce projet est sous licence **MIT** — voir [LICENSE](LICENSE).

---

<p align="center">
  Projet réalisé dans un cadre portfolio — Data Science · ML Engineering · Full Stack
</p>

# Guide de déploiement

## Frontend (Vercel)

1. Importer le repo GitHub
2. Root directory : `frontend`
3. Build : `npm run build` · Output : `dist`
4. Variable : `VITE_API_URL=https://api.burnoutcheck.com`

## Backend (VPS Hostinger Ubuntu)

```bash
ssh user@your-vps-ip
bash deployment/setup-server.sh
sudo mkdir -p /opt/burnoutcheck && cd /opt/burnoutcheck
git clone https://github.com/YOUR_USER/burnoutcheck.git .
cp .env.example .env   # éditer DATABASE_URL, SECRET_KEY, ALLOWED_ORIGINS
python scripts/train_model.py   # ou copier models/ depuis CI
bash deployment/deploy.sh
bash deployment/ssl-setup.sh
```

## Neon PostgreSQL

1. Créer un projet sur [neon.tech](https://neon.tech)
2. Copier la connection string dans `DATABASE_URL`
3. Les tables sont créées au démarrage FastAPI (`create_all`)

## DNS

| Type | Name | Value        |
|------|------|--------------|
| A    | api  | VPS IP       |
| CNAME| www  | vercel.app   |

## Vérification

```bash
curl https://api.burnoutcheck.com/health
```

#!/bin/bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/burnoutcheck}"
cd "$APP_DIR"

git pull origin main

docker compose -f deployment/docker-compose.prod.yml build --no-cache
docker compose -f deployment/docker-compose.prod.yml up -d

sudo cp deployment/nginx.conf /etc/nginx/sites-available/burnoutcheck
sudo ln -sf /etc/nginx/sites-available/burnoutcheck /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

curl -sf http://127.0.0.1:8000/health && echo "Deploy OK"

#!/bin/bash
set -euo pipefail

DOMAIN="${DOMAIN:-api.burnoutcheck.com}"
EMAIL="${SSL_EMAIL:-your-email@example.com}"

sudo certbot --nginx -d "$DOMAIN" --email "$EMAIL" --agree-tos --non-interactive
sudo certbot renew --dry-run
echo "SSL configured for $DOMAIN"

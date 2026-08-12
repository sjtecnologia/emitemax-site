#!/bin/bash
# Deploy do emitemax-site na VPS.
# Autenticacao via chave SSH (ou senha digitada interativamente). Nenhum segredo fica no repositorio.
set -euo pipefail

HOST="${DEPLOY_HOST:-emitemax-vps}"
APP_DIR="${DEPLOY_APP_DIR:-~/apps/emitemax-site}"

ssh -o StrictHostKeyChecking=accept-new "$HOST" \
  "cd $APP_DIR && git pull origin main && npm run build && pm2 restart emitemax"

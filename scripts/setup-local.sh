#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
if ! command -v mkcert >/dev/null 2>&1; then
  echo 'mkcert가 필요합니다. macOS: brew install mkcert'
  exit 1
fi
if [ "$(uname)" = Darwin ] && [ -d "$HOME/Library/Application Support/Firefox/Profiles" ] && ! command -v certutil >/dev/null 2>&1; then
  echo "Firefox 인증서 등록을 위해 먼저 brew install nss 를 실행해주세요."
  exit 1
fi
mkcert -install
mkdir -p .certs
mkcert -cert-file .certs/local.es-prac.app.pem -key-file .certs/local.es-prac.app-key.pem local.es-prac.app
chmod 600 .certs/local.es-prac.app-key.pem
if ! awk '$1 == "127.0.0.1" {for (i=2;i<=NF;i++) if ($i == "local.es-prac.app") found=1} END {exit !found}' /etc/hosts; then
  printf '\n127.0.0.1 local.es-prac.app\n' | sudo tee -a /etc/hosts >/dev/null
fi
if [ "$(uname)" = Darwin ]; then
  sudo dscacheutil -flushcache
  sudo killall -HUP mDNSResponder
fi
docker compose up --build -d --wait
printf '\nOpen https://local.es-prac.app\n'

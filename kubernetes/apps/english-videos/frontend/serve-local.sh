#!/bin/bash

# Script simples para testar a aplicação localmente

echo "🚀 Starting English Videos Hub locally..."
echo "Open your browser at: http://localhost:3000"
echo "Press Ctrl+C to stop"
echo ""

# Cria diretório de dados se não existir
mkdir -p /tmp/english-videos-data
echo '{"watched":[]}' > /tmp/english-videos-data/watched.json 2>/dev/null || true

# Inicia o servidor Node.js
node server.js

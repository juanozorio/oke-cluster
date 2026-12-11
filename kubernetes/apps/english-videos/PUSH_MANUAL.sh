#!/bin/bash
# Script para fazer push manual da imagem

set -e

echo "🏗️  Building image..."
cd /home/juan/Dev/oke-free/kubernetes/apps/english-videos/frontend
docker build -t juanozorio/english-videos:latest .

echo ""
echo "📊 Tamanho da imagem:"
docker images | grep juanozorio/english-videos

echo ""
echo "🚀 Fazendo push para Docker Hub..."
echo "   (Pode levar alguns minutos dependendo da conexão)"
docker push juanozorio/english-videos:latest

echo ""
echo "✅ Push concluído!"
echo ""
echo "Agora atualize o deployment:"
echo "  cd /home/juan/Dev/oke-free"
echo "  git add ."
echo "  git commit -m 'feat: add english-videos hub'"
echo "  git push"

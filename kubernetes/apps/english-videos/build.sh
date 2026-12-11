#!/bin/bash
set -e

# Script de build e deploy do English Videos Hub

IMAGE_NAME="juanozorio/english-videos"
IMAGE_TAG="${1:-latest}"

echo "🏗️  Building English Videos Hub..."
echo "Image: ${IMAGE_NAME}:${IMAGE_TAG}"
echo ""

# Build da imagem
cd frontend
docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .

echo ""
echo "✅ Build completed!"
echo ""
echo "Para testar localmente:"
echo "  docker run -p 3000:3000 -v \$(pwd)/data:/data ${IMAGE_NAME}:${IMAGE_TAG}"
echo "  Acesse: http://localhost:3000"
echo ""
echo "Para fazer push:"
echo "  docker push ${IMAGE_NAME}:${IMAGE_TAG}"
echo ""
echo "Para deploy no Kubernetes:"
echo "  kubectl apply -k ../manifests/"
echo ""
echo "⚠️  IMPORTANTE: Os dados são salvos em /data/watched.json no container"
echo "   Para persistência real, o Kubernetes usa um PersistentVolumeClaim"

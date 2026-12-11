# 🚀 Quick Start - English Videos Hub

## Testar localmente (sem Docker)

```bash
cd kubernetes/apps/english-videos/frontend
./serve-local.sh
```

Acesse: http://localhost:8000

## Build da imagem Docker

```bash
cd kubernetes/apps/english-videos
./build.sh latest
```

## Testar com Docker

```bash
docker run -p 8080:80 juanozorio/english-videos:latest
```

Acesse: http://localhost:8080

## Deploy no Kubernetes

### Opção 1: Deploy direto com kubectl

```bash
kubectl apply -k kubernetes/apps/english-videos/manifests/
```

### Opção 2: Deploy com ArgoCD (recomendado)

```bash
kubectl apply -f kubernetes/apps/english-videos/application.yaml
```

## Verificar deploy

```bash
# Verificar pods
kubectl get pods -n english-videos

# Verificar service
kubectl get svc -n english-videos

# Verificar ingress
kubectl get ingress -n english-videos

# Ver logs
kubectl logs -n english-videos -l app=english-videos -f
```

## Atualizar vídeos

1. Edite `frontend/videos.json`
2. Faça rebuild da imagem:
   ```bash
   ./build.sh v1.1
   ```
3. Push da imagem:
   ```bash
   docker push juanozorio/english-videos:v1.1
   ```
4. Atualize `manifests/deployment.yaml` com a nova tag
5. O ArgoCD fará deploy automático (ou use `kubectl apply`)

## Remover do cluster

```bash
kubectl delete -k kubernetes/apps/english-videos/manifests/
# ou
kubectl delete -f kubernetes/apps/english-videos/application.yaml
```

## Troubleshooting

### Pod não inicia

```bash
kubectl describe pod -n english-videos -l app=english-videos
kubectl logs -n english-videos -l app=english-videos
```

### Ingress não funciona

```bash
# Verificar se o ingress-nginx está rodando
kubectl get pods -n ingress-nginx

# Verificar certificado TLS
kubectl get certificate -n english-videos
```

### Dados não persistem

Os dados de "assistido" são salvos no localStorage do navegador. Se limpar o cache, os dados serão perdidos. Para persistência real, seria necessário implementar um backend.

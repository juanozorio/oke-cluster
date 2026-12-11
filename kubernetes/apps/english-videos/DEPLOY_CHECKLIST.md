# ✅ Deploy Checklist

Use este checklist antes de fazer deploy em produção.

## 📋 Pré-Deploy

### 1. Configuração
- [ ] Domínio configurado no `manifests/ingress.yaml`
- [ ] DNS apontando para o LoadBalancer do Ingress
- [ ] Secrets do Docker Hub configurados (se repositório privado)
- [ ] cert-manager instalado no cluster
- [ ] ingress-nginx instalado e funcionando

### 2. Dados
- [ ] `videos.json` está completo e válido
- [ ] URLs do YouTube foram testadas
- [ ] Níveis estão corretos (a0, a1, a2, etc.)
- [ ] Nenhum vídeo com `youtubeUrl: null` (ou tratado no código)

### 3. Build
- [ ] Dockerfile testado localmente
- [ ] Imagem construída com sucesso
- [ ] Imagem testada com `docker run`
- [ ] Tag da imagem está correta no `deployment.yaml`

### 4. Kubernetes
- [ ] Namespace existe ou será criado
- [ ] Resource limits são adequados
- [ ] Replicas configuradas (2+ para HA)
- [ ] Health checks configurados

## 🚀 Deploy

### Opção A: ArgoCD (Recomendado)

```bash
# 1. Aplica a Application
kubectl apply -f kubernetes/apps/english-videos/application.yaml

# 2. Verifica status
kubectl get application english-videos -n argocd

# 3. Aguarda sync
watch kubectl get pods -n english-videos

# 4. Verifica logs
kubectl logs -n english-videos -l app=english-videos
```

### Opção B: kubectl direto

```bash
# 1. Aplica manifests
kubectl apply -k kubernetes/apps/english-videos/manifests/

# 2. Aguarda rollout
kubectl rollout status deployment/english-videos -n english-videos

# 3. Verifica pods
kubectl get pods -n english-videos

# 4. Verifica service
kubectl get svc -n english-videos
```

## 🔍 Pós-Deploy

### 1. Verificar Pods
```bash
# Status dos pods
kubectl get pods -n english-videos

# Deve ver: 2/2 Running
# Se não:
kubectl describe pod -n english-videos -l app=english-videos
kubectl logs -n english-videos -l app=english-videos
```

### 2. Verificar Service
```bash
kubectl get svc -n english-videos

# Deve ver: ClusterIP com porta 80
# Teste interno:
kubectl run -it --rm debug --image=alpine --restart=Never -- wget -qO- http://english-videos.english-videos.svc.cluster.local
```

### 3. Verificar Ingress
```bash
kubectl get ingress -n english-videos

# Deve mostrar o host configurado
# Verificar certificate:
kubectl get certificate -n english-videos

# Status deve ser: Ready=True
```

### 4. Testar HTTPS
```bash
# Curl
curl -I https://english.ozorio.dev.br

# Deve retornar: HTTP/2 200
# Se 503: Pods não estão ready
# Se timeout: DNS ou Ingress com problema
```

### 5. Testar no Browser
- [ ] Acessa o domínio
- [ ] HTTPS funciona (cadeado verde)
- [ ] Vídeos carregam
- [ ] Filtros funcionam
- [ ] Busca funciona
- [ ] Marcar como assistido funciona
- [ ] Dados persistem após reload
- [ ] Responsivo no mobile

## 🔧 Troubleshooting

### Pods não iniciam (CrashLoopBackOff)

```bash
# Ver logs
kubectl logs -n english-videos -l app=english-videos --previous

# Possíveis causas:
# - Imagem não existe
# - Pull secret inválido
# - Nginx config inválida
```

### Pods Running mas Service não responde

```bash
# Testar endpoint diretamente
kubectl port-forward -n english-videos svc/english-videos 8080:80

# Acesse: http://localhost:8080
# Se funciona: Problema no Ingress
# Se não funciona: Problema no Service/Deployment
```

### Ingress não funciona

```bash
# 1. Verificar ingress-nginx
kubectl get pods -n ingress-nginx

# 2. Verificar ingress class
kubectl get ingressclass

# 3. Ver logs do ingress
kubectl logs -n ingress-nginx -l app.kubernetes.io/component=controller
```

### Certificate não emite

```bash
# Ver status detalhado
kubectl describe certificate -n english-videos

# Ver CertificateRequest
kubectl get certificaterequest -n english-videos

# Ver Challenge (Let's Encrypt)
kubectl get challenge -n english-videos

# Se stuck: deletar e recriar
kubectl delete certificate english-videos-tls -n english-videos
# ArgoCD vai recriar
```

### Vídeos não carregam

```bash
# 1. Verificar se videos.json está na imagem
kubectl exec -n english-videos deploy/english-videos -- cat /usr/share/nginx/html/videos.json | head -20

# 2. Verificar CORS (se aplicável)
# 3. Ver console do browser (F12)
```

## 📊 Monitoramento

### Logs em Tempo Real
```bash
kubectl logs -n english-videos -l app=english-videos -f
```

### Métricas
```bash
# CPU e Memória
kubectl top pods -n english-videos

# Se não funciona: instalar metrics-server
```

### Events
```bash
kubectl get events -n english-videos --sort-by='.lastTimestamp'
```

## 🔄 Atualização

### Atualizar Vídeos
1. Edite `frontend/videos.json`
2. Build nova imagem: `./build.sh v1.1`
3. Push: `docker push juanozorio/english-videos:v1.1`
4. Atualize `manifests/deployment.yaml` (image tag)
5. Commit e push (ArgoCD aplica automaticamente)

### Rollback
```bash
# Com ArgoCD
kubectl patch application english-videos -n argocd --type merge -p '{"spec":{"syncPolicy":{"automated":null}}}'
# Depois faça sync manual para versão anterior

# Sem ArgoCD
kubectl rollout undo deployment/english-videos -n english-videos
```

## 🎉 Deploy Bem-Sucedido!

Se todos os itens estão ✅:
- **Pods**: Running
- **Service**: ClusterIP respondendo
- **Ingress**: Host configurado
- **Certificate**: Ready=True
- **Browser**: Site acessível com HTTPS

**Parabéns! 🚀 Seu English Videos Hub está no ar!**

---

## 📞 Suporte

Se encontrar problemas:
1. Revisite este checklist
2. Verifique logs (`kubectl logs`)
3. Verifique eventos (`kubectl get events`)
4. Consulte documentação do Kubernetes/ArgoCD

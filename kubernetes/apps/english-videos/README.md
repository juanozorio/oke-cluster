# English Videos Hub 🎓

Hub de vídeos de inglês organizados por níveis (A0, A1, A2, B1, B2, C1, C2) com funcionalidade de marcar como assistido.

## 🚀 Funcionalidades

- **Filtros por nível**: A0, A1, A2, B1, B2, C1, C2
- **Busca**: Pesquisar por título ou criador
- **Marcar como assistido**: Checkbox para cada vídeo com persistência no localStorage
- **Estatísticas**: Contadores de vídeos totais e assistidos
- **Thumbnails do YouTube**: Pré-visualização automática dos vídeos
- **Design responsivo**: Funciona em desktop e mobile

## 📦 Estrutura

```
english-videos/
├── application.yaml          # Configuração ArgoCD
├── frontend/                 # Aplicação frontend
│   ├── Dockerfile
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   └── videos.json          # Dados dos vídeos
└── manifests/               # Manifests Kubernetes
    ├── namespace.yaml
    ├── deployment.yaml
    ├── service.yaml
    ├── ingress.yaml
    └── kustomization.yaml
```

## 🔨 Build & Deploy

### 1. Build da imagem Docker

```bash
cd kubernetes/apps/english-videos/frontend
docker build -t juanozorio/english-videos:latest .
docker push juanozorio/english-videos:latest
```

### 2. Deploy manual (sem ArgoCD)

```bash
kubectl apply -k kubernetes/apps/english-videos/manifests/
```

### 3. Deploy com ArgoCD

```bash
# Adiciona a aplicação ao ArgoCD
kubectl apply -f kubernetes/apps/english-videos/application.yaml

# O ArgoCD fará o sync automático
```

## 🌐 Acesso

Após o deploy, a aplicação estará disponível em:
- **URL**: https://english.ozorio.dev.br
- **Namespace**: english-videos

## 📝 Atualizar vídeos

Para adicionar ou modificar vídeos, edite o arquivo `frontend/videos.json`:

```json
{
  "level": "a1",
  "title": "Título do vídeo",
  "creator": "Nome do criador",
  "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

Depois faça rebuild da imagem e o ArgoCD fará o deploy automático.

## 🎨 Customização

### Cores

Edite as variáveis CSS em `frontend/style.css`:

```css
:root {
    --primary-color: #2563eb;
    --secondary-color: #3b82f6;
    --success-color: #10b981;
    /* ... */
}
```

### Domínio

Edite `manifests/ingress.yaml` para alterar o domínio:

```yaml
spec:
  tls:
  - hosts:
    - seu-dominio.com
```

## 🔄 CI/CD

O projeto usa ArgoCD para deploy contínuo:
- **Sync automático**: Mudanças no repo são aplicadas automaticamente
- **Self-heal**: Desfaz mudanças manuais no cluster
- **Prune**: Remove recursos deletados do repo

## 📊 Monitoramento

```bash
# Status da aplicação
kubectl get pods -n english-videos

# Logs
kubectl logs -n english-videos -l app=english-videos

# Ingress
kubectl get ingress -n english-videos
```

## 🛠️ Desenvolvimento local

```bash
cd frontend
# Serve com qualquer servidor HTTP
python3 -m http.server 8000
# ou
npx serve .
```

Acesse: http://localhost:8000

## 📄 Licença

Este projeto é de código aberto.

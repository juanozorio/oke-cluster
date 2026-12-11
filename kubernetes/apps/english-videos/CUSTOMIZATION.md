# 🎨 Guia de Customização

## Mudar Cores

### Paleta Principal
Edite `frontend/style.css`:

```css
:root {
    --primary-color: #2563eb;      /* Cor principal (botões, badges) */
    --secondary-color: #3b82f6;    /* Cor hover */
    --success-color: #10b981;      /* Cor "assistido" */
    --bg-color: #f8fafc;           /* Fundo da página */
    --card-bg: #ffffff;            /* Fundo dos cards */
    --text-primary: #1e293b;       /* Texto principal */
    --text-secondary: #64748b;     /* Texto secundário */
    --border-color: #e2e8f0;       /* Bordas */
}
```

### Exemplo: Tema Roxo
```css
:root {
    --primary-color: #7c3aed;      /* Roxo */
    --secondary-color: #8b5cf6;    /* Roxo claro */
    --success-color: #10b981;      /* Verde (mantém) */
}
```

### Exemplo: Tema Dark
```css
:root {
    --primary-color: #3b82f6;
    --secondary-color: #60a5fa;
    --success-color: #10b981;
    --bg-color: #0f172a;           /* Azul escuro */
    --card-bg: #1e293b;            /* Cinza escuro */
    --text-primary: #f1f5f9;       /* Branco */
    --text-secondary: #94a3b8;     /* Cinza claro */
    --border-color: #334155;       /* Cinza */
}
```

## Mudar Fontes

### Fonte do Sistema
Edite `frontend/style.css`:

```css
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Usar Google Fonts
1. Adicione no `<head>` do `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

2. Use no CSS:
```css
body {
    font-family: 'Poppins', sans-serif;
}
```

## Mudar Layout

### Cards por Linha
Edite `frontend/style.css`:

```css
/* Padrão: auto-fill baseado em 350px */
.videos-grid {
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
}

/* 3 cards por linha */
.videos-grid {
    grid-template-columns: repeat(3, 1fr);
}

/* 4 cards por linha */
.videos-grid {
    grid-template-columns: repeat(4, 1fr);
}
```

### Espaçamento entre Cards
```css
.videos-grid {
    gap: 2rem;  /* Padrão: 1.5rem */
}
```

### Largura Máxima do Container
```css
.container {
    max-width: 1600px;  /* Padrão: 1400px */
}
```

## Mudar Textos

### Título da Página
Edite `frontend/index.html`:

```html
<h1>🎯 Meu Hub de Vídeos</h1>
<p class="subtitle">Aprenda inglês do seu jeito</p>
```

### Nomes dos Níveis
Para mudar como os níveis aparecem, edite `frontend/index.html`:

```html
<label class="level-btn">
    <input type="checkbox" id="filter-a0" value="a0" checked>
    <span>Iniciante</span>  <!-- Em vez de "A0" -->
</label>
```

### Placeholder da Busca
```html
<input type="text" id="search" placeholder="O que você quer aprender hoje?">
```

## Adicionar Novos Filtros

### Por Criador
1. Adicione no HTML após os filtros de nível:
```html
<div class="creator-filters">
    <label class="filter-label">Criador:</label>
    <select id="creator-filter">
        <option value="">Todos</option>
        <option value="Finn">Finn</option>
        <option value="Kameron">Kameron</option>
    </select>
</div>
```

2. Atualize `filterVideos()` em `app.js`:
```javascript
const selectedCreator = document.getElementById('creator-filter').value;
if (selectedCreator && video.creator !== selectedCreator) {
    return false;
}
```

### Por Duração (requer adicionar campo no JSON)
Similar ao filtro de criador, mas filtrando por `video.duration`.

## Customizar Thumbnails

### Tamanho do Thumbnail
YouTube oferece vários tamanhos:

```javascript
// Padrão atual (320x180)
const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;

// Alta qualidade (480x360)
const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

// Máxima qualidade (1280x720)
const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
```

### Placeholder para Vídeos sem URL
Edite `createVideoCard()` em `app.js`:

```javascript
const thumbnailUrl = videoId 
    ? `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`
    : 'https://via.placeholder.com/480x270/667eea/ffffff?text=No+Video';
```

## Adicionar Funcionalidades

### Favoritos
1. Adicione botão no card:
```html
<button class="btn btn-favorite" data-video-key="${videoKey}">
    ${isFavorite ? '⭐' : '☆'}
</button>
```

2. Adicione lógica no `app.js`:
```javascript
let favoriteVideos = new Set();

function toggleFavorite(videoKey) {
    if (favoriteVideos.has(videoKey)) {
        favoriteVideos.delete(videoKey);
    } else {
        favoriteVideos.add(videoKey);
    }
    localStorage.setItem('favoriteVideos', JSON.stringify([...favoriteVideos]));
    renderVideos();
}
```

### Notas por Vídeo
1. Adicione textarea no card
2. Salve no localStorage com chave `notes-${videoKey}`
3. Carregue e exiba ao renderizar

### Ordenação
Adicione dropdown:
```html
<select id="sort-by">
    <option value="level">Nível</option>
    <option value="title">Título</option>
    <option value="creator">Criador</option>
</select>
```

E ordene antes de renderizar:
```javascript
filteredVideos.sort((a, b) => {
    const sortBy = document.getElementById('sort-by').value;
    return a[sortBy].localeCompare(b[sortBy]);
});
```

## Mudar Domínio/URLs

### Domínio
Edite `manifests/ingress.yaml`:

```yaml
spec:
  tls:
  - hosts:
    - videos.seudominio.com  # <-- Mude aqui
    secretName: english-videos-tls
  rules:
  - host: videos.seudominio.com  # <-- E aqui
```

### Namespace
Para usar outro namespace:

1. Mude em TODOS os arquivos YAML:
```yaml
namespace: meu-namespace
```

2. Ou use Kustomize para sobrescrever:
```yaml
# kustomization.yaml
namespace: meu-namespace
```

## Otimizações de Performance

### Habilitar Service Worker (PWA)
Crie `frontend/sw.js`:

```javascript
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open('video-hub-v1').then((cache) => {
            return cache.addAll([
                '/',
                '/index.html',
                '/style.css',
                '/app.js',
                '/videos.json'
            ]);
        })
    );
});
```

Registre no `app.js`:
```javascript
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js');
}
```

### Lazy Load de Thumbnails
Use Intersection Observer para carregar thumbnails só quando visíveis.

## Branding

### Favicon
Adicione no `<head>` do `index.html`:
```html
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎓</text></svg>">
```

### Logo
Adicione imagem no header:
```html
<header>
    <img src="logo.png" alt="Logo" style="max-width: 200px;">
    <h1>English Videos Hub</h1>
</header>
```

## Analytics

### Google Analytics
Adicione no `<head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Eventos Personalizados
Track quando usuário assiste vídeo:

```javascript
function trackVideoWatch(video) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'watch_video', {
            'video_title': video.title,
            'video_level': video.level,
            'video_creator': video.creator
        });
    }
}
```

---

## 🎯 Dica Final

Depois de qualquer mudança:

1. **Teste localmente**: `./serve-local.sh`
2. **Build**: `./build.sh v1.x`
3. **Push**: `docker push juanozorio/english-videos:v1.x`
4. **Deploy**: ArgoCD detecta e aplica automaticamente

Happy coding! 🚀

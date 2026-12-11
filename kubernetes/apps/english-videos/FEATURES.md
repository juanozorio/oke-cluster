# 🎯 Features do English Videos Hub

## Interface Principal

### 📺 Card de Vídeo
Cada vídeo é apresentado em um card bonito contendo:
- **Thumbnail do YouTube** (gerado automaticamente)
- **Badge de nível** (A0, A1, A2, etc.) no canto superior esquerdo
- **Título do vídeo** em destaque
- **Nome do criador** com ícone
- **Botão "Assistir"** que abre o vídeo no YouTube
- **Botão "Marcar"** para marcar como assistido

### 🎨 Estados Visuais
- **Normal**: Card com cores vibrantes
- **Hover**: Card levanta com sombra (efeito 3D)
- **Assistido**: Card com opacidade reduzida (60%)
- **Marcado**: Botão verde com ✓

## 🔍 Filtros e Busca

### Filtros por Nível
Clique nos badges de nível para filtrar:
- **A0** - Iniciante absoluto (azul)
- **A1** - Básico
- **A2** - Pré-intermediário
- **B1** - Intermediário
- **B2** - Intermediário superior
- **C1** - Avançado
- **C2** - Proficiência

✨ **Múltipla seleção**: Pode selecionar vários níveis ao mesmo tempo!

### 🔎 Busca
Digite para buscar em:
- Títulos dos vídeos
- Nomes dos criadores

A busca é **case-insensitive** e funciona em tempo real!

### 👁️ Filtro de Assistidos
Checkbox "Mostrar apenas não assistidos":
- **Desmarcado**: Mostra todos os vídeos (padrão)
- **Marcado**: Esconde vídeos já assistidos

## 📊 Estatísticas

No topo da página, você vê:
- **Total de vídeos**: Baseado nos filtros ativos
- **Vídeos assistidos**: Quantos você já marcou como assistidos

Exemplo: "147 vídeos | 23 assistidos"

## 💾 Persistência de Dados

### Como funciona?
Os dados de "assistido" são salvos no **localStorage** do navegador:
- ✅ Sobrevive a recarregamentos da página
- ✅ Funciona offline
- ❌ Não sincroniza entre dispositivos
- ❌ Limpar cache do browser = perder dados

### Chave única
Cada vídeo tem uma chave única: `{level}-{title}-{creator}`

Exemplo: `a0-Coffee-Finn`

## 📱 Design Responsivo

### Desktop (> 768px)
- Grid com múltiplas colunas (auto-fill)
- Filtros em linha horizontal
- Cards maiores com mais detalhes

### Mobile (≤ 768px)
- Uma coluna
- Filtros centralizados e empilhados
- Cards otimizados para toque
- Fonte e espaçamentos ajustados

## 🎨 Paleta de Cores

```
Primária:    #2563eb (azul)
Secundária:  #3b82f6 (azul claro)
Sucesso:     #10b981 (verde)
Fundo:       #f8fafc (cinza muito claro)
Cards:       #ffffff (branco)
Texto:       #1e293b (cinza escuro)
```

## ⚡ Performance

### Otimizações
- **Lazy loading**: Thumbnails carregam sob demanda
- **Debouncing**: Busca não sobrecarrega durante digitação
- **CSS puro**: Sem frameworks pesados
- **Gzip**: Nginx comprime assets
- **Cache headers**: Browsers fazem cache de CSS/JS

### Métricas esperadas
- **First Paint**: < 1s
- **Interativo**: < 2s
- **Bundle total**: < 50KB (sem vídeos)

## 🔗 URLs do YouTube

A aplicação aceita ambos os formatos:
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`

E extrai automaticamente:
- **ID do vídeo**: Para gerar thumbnail
- **Link direto**: Para botão "Assistir"

## 🎯 UX Details

### Feedback Visual
- **Hover em botões**: Levanta 2px
- **Hover em cards**: Levanta 4px com sombra maior
- **Click em checkbox**: Transição suave
- **Marcar vídeo**: Animação de mudança de cor

### Acessibilidade
- Labels semânticos
- Contraste WCAG AA
- Keyboard navigation
- Screen reader friendly

### Estados de Erro
- **Sem resultados**: Mensagem amigável
- **Vídeo sem URL**: Botão desabilitado
- **Erro ao carregar**: Mensagem de erro

## 🚀 Fluxo de Uso Típico

1. **Usuário entra** no site
2. **Vê todos os vídeos** organizados por nível
3. **Filtra por nível** (ex: apenas A1)
4. **Busca** por tema (ex: "vocabulary")
5. **Clica** em "Assistir" → Abre YouTube
6. **Marca** como assistido após ver
7. **Ativa** filtro "apenas não assistidos"
8. **Continua** estudando! 📚

## 🎓 Níveis CEFR

A aplicação usa o **Common European Framework of Reference** (CEFR):

| Nível | Descrição | Habilidades |
|-------|-----------|-------------|
| A0 | Iniciante absoluto | Palavras básicas, frases simples |
| A1 | Básico | Conversas cotidianas simples |
| A2 | Pré-intermediário | Situações familiares |
| B1 | Intermediário | Viagens, trabalho básico |
| B2 | Intermediário superior | Conversas fluentes |
| C1 | Avançado | Profissional, acadêmico |
| C2 | Proficiência | Nativo-like |

## 💡 Dicas de Uso

1. **Comece pelo seu nível**: Use os filtros
2. **Seja consistente**: Marque todos os vídeos assistidos
3. **Use a busca**: Encontre temas específicos
4. **Revise**: Desmarque e reassista vídeos importantes
5. **Progrida**: Suba de nível gradualmente

## 🔮 Features Futuras (Ideias)

- [ ] Notas por vídeo
- [ ] Favoritos
- [ ] Playlists personalizadas
- [ ] Estatísticas detalhadas
- [ ] Export/Import de progresso
- [ ] Sincronização entre dispositivos
- [ ] Player embutido
- [ ] Modo escuro
- [ ] Recomendações baseadas em IA
- [ ] Integração com calendário de estudos

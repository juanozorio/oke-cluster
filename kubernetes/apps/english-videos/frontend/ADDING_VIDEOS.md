# 📹 Como Adicionar Novos Vídeos

## Formato do JSON

Cada vídeo deve seguir este formato:

```json
{
  "level": "a0",
  "title": "Título do vídeo",
  "creator": "Nome do criador",
  "youtubeUrl": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

## Níveis disponíveis

- `a0` - Iniciante absoluto
- `a1` - Básico
- `a2` - Pré-intermediário
- `b1` - Intermediário
- `b2` - Intermediário superior
- `c1` - Avançado
- `c2` - Proficiência

## Exemplo de adição

Abra `videos.json` e adicione no array:

```json
[
  {
    "level": "a1",
    "title": "My First Day at School",
    "creator": "English Teacher Sarah",
    "youtubeUrl": "https://www.youtube.com/watch?v=abc123"
  },
  ...outros vídeos...
]
```

## URLs aceitas

Ambos os formatos de URL do YouTube funcionam:
- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`

## Validação

A aplicação carrega automaticamente o thumbnail do YouTube se a URL for válida.

## Após adicionar vídeos

1. Salve o arquivo `videos.json`
2. Faça rebuild da imagem Docker
3. Deploy no cluster

Ou se estiver testando localmente, apenas recarregue a página!

## Dica: Obter dados de múltiplos vídeos

Se você tem uma lista de URLs, pode criar um script para gerar o JSON:

```python
videos = [
    ("a0", "Coffee", "Finn", "https://www.youtube.com/watch?v=pc8WFYhkatA"),
    ("a0", "Healthy", "Finn", "https://www.youtube.com/watch?v=GC4XIqGB2RM"),
]

import json
result = [
    {
        "level": level,
        "title": title,
        "creator": creator,
        "youtubeUrl": url
    }
    for level, title, creator, url in videos
]

print(json.dumps(result, indent=2))
```

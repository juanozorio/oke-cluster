# 💾 Persistência de Dados

## Como Funciona

Os vídeos marcados como "assistidos" são salvos em um arquivo JSON **dentro do container** (filesystem efêmero):

```
Container
└── /data/watched.json
    {
      "watched": [
        "a0-Coffee-Finn",
        "a1-Vocabulary-Kameron",
        ...
      ]
    }
```

## Arquitetura

```
Frontend (Browser)
    ↓ POST /api/watched
Node.js Server
    ↓ fs.writeFileSync()
/data/watched.json (filesystem do container)
```

### Fluxo:

1. **Usuário marca vídeo** → JavaScript faz `POST /api/watched`
2. **Server recebe** → Salva em `/data/watched.json`
3. **Dados persistem** → Enquanto o container estiver vivo

## ⚠️ Dados Efêmeros

**IMPORTANTE:** Os dados são salvos no filesystem do container, que é **efêmero**:

- ✅ Dados sobrevivem a **reloads da página**
- ✅ Funciona **sem dependências externas**
- ❌ Dados **NÃO sobrevivem** a restart do pod
- ❌ Dados **NÃO sobrevivem** a update da aplicação
- ❌ Dados **NÃO sobrevivem** a crash do container

**Quando o pod morre/reinicia = perde todos os dados marcados.**

Isso é aceitável se:
- Uso casual/temporário
- Não há problema perder o progresso
- Simplicidade > Persistência

## Comportamento

### Cenários que MANTÊM os dados:
- ✅ Reload da página no browser
- ✅ Fechar e abrir o browser
- ✅ Múltiplos usuários acessando (estado compartilhado)

### Cenários que PERDEM os dados:
- ❌ `kubectl delete pod`
- ❌ `kubectl rollout restart`
- ❌ Pod crash / OOMKilled
- ❌ Deploy de nova versão
- ❌ Node drain / restart

## Alternativas se Precisar de Persistência Real

### Opção 1: Voltar para localStorage (Browser)
Dados no navegador do usuário, não no container:
- Sobrevive a restarts do container
- Mas cada usuário tem seu próprio estado
- Limpar cache = perde dados

### Opção 2: PersistentVolumeClaim
Adicionar volume persistente:
- Dados sobrevivem a restarts
- Requer storage class (oci-bv, oci-fss)
- Mais complexo

### Opção 3: Backend com Database
PostgreSQL, MySQL, etc:
- Persistência real
- Multi-user com autenticação
- Alta disponibilidade
- Muito mais complexo

## Testar Localmente

```bash
# Run com container efêmero
docker run -p 3000:3000 juanozorio/english-videos:latest

# Marque alguns vídeos
# Mate o container: Ctrl+C
# Rode de novo
docker run -p 3000:3000 juanozorio/english-videos:latest

# Os dados NÃO estarão mais lá (container novo)
```

## Estado Compartilhado

Como há apenas 1 replica, todos os usuários veem **o mesmo estado**:
- João marca um vídeo → Maria vê como marcado
- Não há autenticação ou separação por usuário
- É tipo uma "lousa compartilhada"

Isso é ok para:
- Uso pessoal
- Pequeno grupo de confiança
- Não precisa de dados por usuário

## Verificar no Kubernetes

```bash
# Ver conteúdo do arquivo
kubectl exec -n english-videos deploy/english-videos -- cat /data/watched.json

# Restart do pod (perde dados!)
kubectl delete pod -n english-videos -l app=english-videos

# Depois que subir de novo
kubectl exec -n english-videos deploy/english-videos -- cat /data/watched.json
# Verá: {"watched":[]} (vazio de novo)
```

## Conclusão

✅ **Implementado:** Persistência simples em arquivo efêmero
✅ **Simplicidade:** Zero dependências externas
⚠️ **Trade-off:** Perde dados em restart do pod
✅ **Aceitável:** Para uso casual onde perder progresso não é crítico

Se precisar de persistência real no futuro, considere as opções acima.

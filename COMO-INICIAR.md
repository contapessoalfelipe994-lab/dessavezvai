# 🚀 Como Iniciar o BarberPro

## ⚠️ IMPORTANTE: Sempre inicie o servidor backend antes do frontend!

## Opção 1: Iniciar Tudo de Uma Vez (Recomendado)

```powershell
npm start
```

Este comando:
- ✅ Mata processos antigos na porta 3001
- ✅ Inicia o servidor backend em uma janela separada
- ✅ Aguarda o servidor ficar pronto
- ✅ Inicia o frontend

## Opção 2: Iniciar Separadamente

### 1. Primeiro, inicie o servidor backend:
```powershell
npm run server:start
```

### 2. Depois, em outro terminal, inicie o frontend:
```powershell
npm run dev
```

## 🔍 Verificar Status

Para verificar se o servidor está rodando:
```powershell
npm run server:check
```

## 🛑 Parar Servidor

Para parar o servidor backend:
```powershell
npm run server:kill
```

## ❌ Erro: "ECONNREFUSED" ou "http proxy error"

Se você ver este erro no Vite:
```
[vite] http proxy error: /api/register
AggregateError [ECONNREFUSED]
```

**Solução:**
1. Verifique se o servidor está rodando: `npm run server:check`
2. Se não estiver, inicie: `npm run server:start`
3. Aguarde alguns segundos e recarregue o frontend

## 📋 Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia frontend e backend juntos |
| `npm run dev` | Inicia apenas o frontend (porta 3000) |
| `npm run server` | Inicia apenas o backend (porta 3001) |
| `npm run server:start` | Mata processos antigos e inicia backend |
| `npm run server:kill` | Para o servidor backend |
| `npm run server:check` | Verifica status do servidor |

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:3001
- **Health Check:** http://localhost:3001/api/health

## 💡 Dica

Se o servidor não iniciar, verifique:
1. Se a porta 3001 está livre: `netstat -ano | findstr :3001`
2. Se há erros no console do servidor
3. Se o arquivo `database.json` existe na raiz do projeto

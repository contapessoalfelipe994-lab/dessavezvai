# Status do Servidor e Banco de Dados

## ✅ Servidor Status: FUNCIONANDO

- **Porta:** 3001
- **URL:** http://localhost:3001
- **Health Check:** http://localhost:3001/api/health
- **Status:** ✅ Online e respondendo

## ✅ Banco de Dados Status: FUNCIONANDO

- **Tipo:** JSON (database.json)
- **Localização:** Raiz do projeto
- **Status:** ✅ Criado e com dados

### Estrutura do Banco de Dados:
- **users** - Usuários (barbeiros e donos)
- **shops** - Barbearias
- **customers** - Clientes
- **appointments** - Agendamentos
- **finances** - Registros financeiros

## 📋 Rotas da API Disponíveis

### Autenticação
- `POST /api/register` - Registrar novo usuário
- `POST /api/login` - Fazer login
- `GET /api/sync` - Sincronizar dados (requer autenticação)

### Clientes (CRUD Completo)
- `GET /api/customers` - Listar todos os clientes
- `GET /api/customers/:id` - Buscar cliente por ID
- `POST /api/customers` - Criar novo cliente
- `PUT /api/customers/:id` - Atualizar cliente
- `DELETE /api/customers/:id` - Deletar cliente

### Agendamentos
- `POST /api/appointments` - Criar agendamento
- `POST /api/appointments/:id/complete` - Finalizar agendamento

### Barbearia
- `POST /api/barbershop` - Criar barbearia
- `POST /api/barbershop/join` - Entrar em barbearia

### Outros
- `PATCH /api/barbers/:id/commission` - Atualizar comissão
- `GET /api/health` - Health check

## 🚀 Como Iniciar o Servidor

### Opção 1: Script Automático (Recomendado)
```powershell
npm run server:start
```
Este comando mata processos existentes e inicia o servidor automaticamente.

### Opção 2: Manual
```powershell
npm run server
```

### Opção 3: Direto
```powershell
node server.js
```

## 🛑 Como Parar o Servidor

### Opção 1: Script
```powershell
npm run server:kill
```

### Opção 2: Manual (Ctrl+C)
Pressione `Ctrl+C` no terminal onde o servidor está rodando.

## 🔧 Solução de Problemas

### Erro: "EADDRINUSE: address already in use :::3001"
```powershell
npm run server:kill
npm run server:start
```

### Verificar se o servidor está rodando
```powershell
netstat -ano | findstr :3001
```

### Testar se o servidor está respondendo
```powershell
Invoke-WebRequest -Uri http://localhost:3001/api/health
```

## 📊 Dados Atuais no Banco

- **Usuários:** 2 cadastrados
- **Barbearias:** 1 cadastrada
- **Clientes:** 1 cadastrado
- **Agendamentos:** 1 agendamento pendente
- **Finanças:** 0 registros

## 🔐 Autenticação

O sistema usa autenticação por token:
- Token é o ID do usuário
- Enviar no header: `Authorization: Bearer {token}`
- Token é retornado no login/registro

## 📝 Notas

- O banco de dados é persistido em `database.json`
- Todos os dados são salvos automaticamente após cada operação
- O servidor suporta CORS para comunicação com o frontend
- O frontend roda na porta 3000 (Vite)
- O backend roda na porta 3001 (Express)

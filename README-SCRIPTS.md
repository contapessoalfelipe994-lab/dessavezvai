# Scripts de Gerenciamento do Servidor

Este projeto inclui scripts PowerShell para facilitar o gerenciamento do servidor.

## Scripts Disponíveis

### 1. `start-server.ps1`
Script que verifica se há processos na porta 3001, mata-os se necessário, e inicia o servidor.

**Como usar:**
```powershell
# Opção 1: Executar diretamente
.\start-server.ps1

# Opção 2: Usar npm script
npm run server:start
```

### 2. `kill-server.ps1`
Script que mata todos os processos rodando na porta 3001.

**Como usar:**
```powershell
# Opção 1: Executar diretamente
.\kill-server.ps1

# Opção 2: Usar npm script
npm run server:kill
```

## Comandos NPM Disponíveis

- `npm run dev` - Inicia o frontend (Vite) na porta 3000
- `npm run server` - Inicia o servidor backend na porta 3001
- `npm run server:start` - Mata processos na porta 3001 e inicia o servidor
- `npm run server:kill` - Mata processos na porta 3001

## Solução de Problemas

### Erro: "EADDRINUSE: address already in use :::3001"

Execute:
```powershell
npm run server:kill
```

Depois inicie o servidor:
```powershell
npm run server:start
```

### Permissão para executar scripts PowerShell

Se receber erro de política de execução, execute no PowerShell como Administrador:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

# 🚀 Guia de Publicação do BarberPro

Este guia mostra como publicar o BarberPro para uso em produção.

## 📦 Opção 1: Publicação Local/Próprio Servidor

### Passo 1: Build do Frontend

```bash
npm run build
```

Isso criará uma pasta `dist` com os arquivos otimizados.

### Passo 2: Configurar Variável de Ambiente

```bash
# Windows PowerShell
$env:NODE_ENV="production"

# Windows CMD
set NODE_ENV=production

# Linux/Mac
export NODE_ENV=production
```

### Passo 3: Iniciar Servidor de Produção

```bash
npm start
```

O servidor iniciará na porta **3001** (ou a porta definida na variável `PORT`).

### Passo 4: Acessar o App

Abra seu navegador em: `http://localhost:3001` ou `http://seu-ip:3001`

---

## ☁️ Opção 2: Publicação no Vercel (Recomendado - Gratuito)

### Passo 1: Instalar Vercel CLI

```bash
npm install -g vercel
```

### Passo 2: Login na Vercel

```bash
vercel login
```

### Passo 3: Deploy

```bash
vercel
```

Siga as instruções no terminal. O Vercel detectará automaticamente o projeto.

### Passo 4: Configurar Variáveis de Ambiente

No painel da Vercel, vá em Settings > Environment Variables:
- `NODE_ENV=production`

### Passo 5: Configurar Build Settings

Crie um arquivo `vercel.json` na raiz do projeto:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    },
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "server.js"
    },
    {
      "src": "/(.*)",
      "dest": "/dist/$1"
    }
  ]
}
```

**Criar arquivo `vercel.json`:**

```bash
# Criar vercel.json com a configuração acima
```

---

## 🌐 Opção 3: Publicação no Railway (Fácil - Gratuito com limite)

### Passo 1: Instalar Railway CLI

```bash
npm install -g @railway/cli
```

### Passo 2: Login

```bash
railway login
```

### Passo 3: Inicializar Projeto

```bash
railway init
```

### Passo 4: Deploy

```bash
railway up
```

Railway detectará automaticamente o `package.json` e fará o build.

---

## 📱 Opção 4: Publicação no Render (Gratuito)

### Passo 1: Criar Conta
Acesse [render.com](https://render.com) e crie uma conta.

### Passo 2: Criar Novo Web Service
1. Clique em "New" > "Web Service"
2. Conecte seu repositório GitHub (ou faça upload)
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `NODE_ENV=production npm start`
   - **Environment:** Node
   - **Port:** 3001

### Passo 3: Deploy
Clique em "Create Web Service" e aguarde o deploy.

---

## 🔧 Configuração de Produção

### Variáveis de Ambiente Importantes

Crie um arquivo `.env` (ou configure no serviço de hospedagem):

```env
NODE_ENV=production
PORT=3001
```

### Backup do Banco de Dados

⚠️ **IMPORTANTE:** O arquivo `database.json` contém todos os dados. Faça backup regularmente!

Para produção, considere usar um banco de dados real (PostgreSQL, MongoDB, etc.).

---

## 📝 Checklist Antes de Publicar

- [ ] Executou `npm run build` com sucesso
- [ ] Testou o app localmente em modo produção
- [ ] Configurou variáveis de ambiente
- [ ] Fez backup do `database.json`
- [ ] Verificou se todos os arquivos necessários estão no repositório
- [ ] Testou a funcionalidade de instalação PWA

---

## 🔗 URLs de Acesso

Após publicar, você receberá uma URL. Use esta URL para:
- ✅ Acessar o app em qualquer dispositivo
- ✅ Compartilhar com seus clientes/barbeiros
- ✅ Instalar como PWA no celular

---

## 🆘 Problemas Comuns

### Erro: "Cannot find module"
**Solução:** Execute `npm install` antes de fazer o build.

### Erro: "Port already in use"
**Solução:** Altere a porta no `.env` ou pare outros processos.

### App não carrega após deploy
**Solução:** Verifique se o build foi concluído e se a rota está configurada corretamente.

---

## 💡 Dica Extra

Para atualizar o app após mudanças:

```bash
npm run build
# Depois, faça deploy novamente seguindo os passos da sua plataforma escolhida
```

---

**Pronto!** Seu app está publicado e acessível para todos! 🎉

# 🚀 Como Publicar o BarberPro

Guia rápido para publicar o app online e poder usar de qualquer lugar!

## ⚡ Método Rápido - Publicação Local

### 1. Fazer o Build

```powershell
npm run build
```

Ou use o script automatizado:

```powershell
.\publicar-local.ps1
```

### 2. Iniciar Servidor

```powershell
$env:NODE_ENV="production"
npm start
```

### 3. Acessar

Abra no navegador: `http://localhost:3001`

---

## 🌐 Publicar Online (Gratuito)

### Opção 1: Railway (Mais Fácil)

1. Acesse [railway.app](https://railway.app)
2. Faça login com GitHub
3. Clique em "New Project"
4. Selecione "Deploy from GitHub repo"
5. Escolha seu repositório
6. Railway detecta automaticamente e faz o deploy!

**Pronto!** Você receberá uma URL como: `https://seu-app.railway.app`

---

### Opção 2: Render (Gratuito)

1. Acesse [render.com](https://render.com)
2. Faça login
3. Clique em "New" > "Web Service"
4. Conecte seu repositório GitHub
5. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `NODE_ENV=production npm start`
6. Clique em "Create Web Service"

**Pronto!** Você receberá uma URL como: `https://seu-app.onrender.com`

---

### Opção 3: Vercel (Recomendado para Frontend)

1. Instale: `npm install -g vercel`
2. Execute: `vercel login`
3. Execute: `vercel`
4. Siga as instruções

**Nota:** O Vercel precisa de configuração adicional para o backend. Veja `PUBLICAR.md` para detalhes.

---

## 📱 Após Publicar

1. Acesse a URL fornecida pelo serviço
2. Cadastre sua conta como **OWNER**
3. Compartilhe o código de convite com seus barbeiros
4. Instale o app no celular usando o botão "Instalar App" nas configurações

---

## 🔄 Atualizar o App

Depois de fazer mudanças:

1. **Para publicação local:**
   ```powershell
   npm run build
   npm start
   ```

2. **Para serviços online:**
   - Faça commit das mudanças no GitHub
   - O serviço fará deploy automático (se configurado)
   - Ou faça deploy manual pela interface do serviço

---

## ⚠️ Importante

- Faça backup do arquivo `database.json` regularmente!
- Mantenha as credenciais de acesso seguras
- Configure um domínio personalizado (opcional nos serviços pagos)

---

## 🆘 Precisa de Ajuda?

Consulte o arquivo `PUBLICAR.md` para instruções detalhadas de cada plataforma.

---

**Boa sorte com sua barbearia! 💇‍♂️**

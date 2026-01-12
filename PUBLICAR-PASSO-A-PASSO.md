# 🚀 Como Publicar o BarberPro - Passo a Passo

## 📌 Opção Recomendada: Render.com (Mais Fácil!)

### Passo 1: Criar Conta no Render

1. Acesse: https://render.com
2. Clique em **"Get Started"** (Grátis)
3. Faça login com sua conta **GitHub** (mais fácil)

### Passo 2: Conectar Repositório GitHub

⚠️ **IMPORTANTE:** Primeiro você precisa colocar seu código no GitHub!

**Se ainda não colocou no GitHub:**

1. Acesse: https://github.com
2. Faça login
3. Clique em **"New repository"** (canto superior direito)
4. Nome: `barberpro` (ou qualquer nome)
5. Deixe **público** ou **privado** (como preferir)
6. **NÃO** marque "Add README" (você já tem)
7. Clique em **"Create repository"**

**Depois, no seu computador:**

```powershell
# No terminal, na pasta do projeto
git init
git add .
git commit -m "Primeiro commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/barberpro.git
git push -u origin main
```

(Substitua SEU_USUARIO pelo seu nome de usuário do GitHub)

### Passo 3: Fazer Deploy no Render

1. Volte para o **Render.com**
2. Clique em **"New"** > **"Web Service"**
3. Selecione seu repositório `barberpro`
4. Configure:

   - **Name:** `barberpro` (ou qualquer nome)
   - **Region:** Escolha o mais próximo (São Paulo, se tiver)
   - **Branch:** `main`
   - **Root Directory:** (deixe vazio)
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `NODE_ENV=production npm start`
   - **Plan:** `Free` (gratuito)

5. Clique em **"Create Web Service"**

### Passo 4: Aguardar Deploy

- Render vai instalar dependências
- Fazer build do frontend
- Iniciar o servidor
- Isso leva uns 3-5 minutos na primeira vez

### Passo 5: Acessar seu App!

Quando terminar, você verá uma URL tipo:
```
https://barberpro.onrender.com
```

**Pronto!** Seu app está online! 🎉

---

## 🔄 Atualizar o App Depois

Sempre que fizer mudanças:

1. No terminal:
   ```powershell
   git add .
   git commit -m "Descrição das mudanças"
   git push
   ```

2. Render faz deploy **automaticamente**! (aguarde 2-3 minutos)

---

## 🌐 Opção 2: Railway.app (Alternativa)

1. Acesse: https://railway.app
2. Login com GitHub
3. Clique em **"New Project"**
4. Selecione **"Deploy from GitHub repo"**
5. Escolha seu repositório
6. Railway detecta automaticamente e faz deploy!

**Pronto!** Você receberá uma URL tipo: `https://seu-app.railway.app`

---

## ⚠️ Importante

### Backup do Banco de Dados

O arquivo `database.json` contém todos os dados. No Render/Railway:

- Os dados são salvos no servidor
- Se você parar o serviço, os dados podem se perder (no plano gratuito)
- **Solução:** Faça backup regular ou use um banco de dados real

### Variáveis de Ambiente

Se precisar de variáveis (como chaves de API), configure em:
- Render: Settings > Environment
- Railway: Variables

---

## 🆘 Problemas Comuns

### "Build failed"

- Verifique se o `package.json` está correto
- Veja os logs no Render/Railway
- Certifique-se que todas as dependências estão no `package.json`

### "App não carrega"

- Aguarde alguns minutos (pode estar iniciando)
- Verifique os logs no painel
- Teste a URL: `https://seu-app.onrender.com/api/health`

### "Cannot GET /"

- Verifique se o build foi concluído
- Certifique-se que o `startCommand` está correto
- Veja os logs para erros

---

## 📱 Depois de Publicar

1. Acesse a URL fornecida
2. Cadastre-se como **PROPRIETÁRIO**
3. Configure sua barbearia
4. Instale o app no celular (botão nas Configurações)
5. Compartilhe código de convite com barbeiros

---

## 💡 Dica Extra

Para um domínio personalizado (tipo `barberpro.com`):

- Render: Settings > Custom Domain (funciona no plano gratuito!)
- Railway: Settings > Domains (pode precisar do plano pago)

---

**Boa sorte com sua barbearia online! 💇‍♂️✨**

# 📤 Como Publicar no GitHub - Passo a Passo

## ✅ Passo 1: Criar Conta no GitHub (se ainda não tem)

1. Acesse: https://github.com
2. Clique em **"Sign up"** (canto superior direito)
3. Preencha seus dados
4. Escolha um plano: **Free** (gratuito é suficiente!)
5. Complete o cadastro

---

## ✅ Passo 2: Criar Repositório no GitHub

1. Depois de fazer login, clique no **"+"** no canto superior direito
2. Selecione **"New repository"**
3. Preencha:
   - **Repository name:** `barberpro` (ou qualquer nome que quiser)
   - **Description:** "Sistema de gestão completo para barbearias"
   - **Public** ou **Private** (escolha o que preferir)
   - **NÃO marque** "Add a README file" (já temos arquivos)
   - **NÃO marque** "Add .gitignore" (já temos)
   - **NÃO marque** "Choose a license"
4. Clique em **"Create repository"**

---

## ✅ Passo 3: Conectar ao GitHub

**IMPORTANTE:** Anote a URL que o GitHub mostra! Será algo como:
```
https://github.com/SEU_USUARIO/barberpro.git
```

### Agora, no terminal (já estou preparando os comandos):

Execute estes comandos **um por vez**:

**1. Verificar se está na pasta certa:**
```powershell
cd E:\usuarios\Felipe\Downloads\barbercu
```

**2. Adicionar o repositório remoto:**
```powershell
git remote add origin https://github.com/SEU_USUARIO/barberpro.git
```
(Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub!)

**3. Renomear branch para main (se necessário):**
```powershell
git branch -M main
```

**4. Enviar para o GitHub:**
```powershell
git push -u origin main
```

**5. Se pedir login:**
- Username: seu nome de usuário do GitHub
- Password: use um **Personal Access Token** (não sua senha normal!)

---

## 🔑 Como Criar Personal Access Token (se pedir senha)

1. No GitHub, clique na sua foto (canto superior direito)
2. Clique em **"Settings"**
3. No menu esquerdo, clique em **"Developer settings"**
4. Clique em **"Personal access tokens"** > **"Tokens (classic)"**
5. Clique em **"Generate new token"** > **"Generate new token (classic)"**
6. Preencha:
   - **Note:** "BarberPro"
   - **Expiration:** escolha (90 dias ou sem expiração)
   - **Scopes:** marque **"repo"** (tudo em repo)
7. Clique em **"Generate token"**
8. **COPIE O TOKEN** (só aparece uma vez!)
9. Use esse token como senha quando pedir no terminal

---

## ✅ Passo 4: Verificar

Depois de fazer push, acesse:
```
https://github.com/SEU_USUARIO/barberpro
```

Você deve ver todos os arquivos do projeto lá!

---

## 🔄 Para Atualizar Depois (Quando Fizer Mudanças)

```powershell
git add .
git commit -m "Descrição das mudanças"
git push
```

---

## 🆘 Problemas Comuns

### "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/barberpro.git
```

### "authentication failed"
- Use Personal Access Token ao invés de senha
- Verifique se o token tem permissão "repo"

### "failed to push"
- Verifique sua conexão com internet
- Tente novamente: `git push -u origin main`

---

## 📝 Resumo dos Comandos

```powershell
# 1. Ir para a pasta
cd E:\usuarios\Felipe\Downloads\barbercu

# 2. Adicionar remoto (SUBSTITUA SEU_USUARIO!)
git remote add origin https://github.com/SEU_USUARIO/barberpro.git

# 3. Renomear branch
git branch -M main

# 4. Enviar
git push -u origin main
```

---

**Pronto! Depois disso, seu código estará no GitHub! 🎉**

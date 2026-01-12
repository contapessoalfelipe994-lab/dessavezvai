# 📤 Como Instalar Git e Publicar no GitHub

## ⚠️ IMPORTANTE: Git Não Está Instalado!

Você precisa instalar o Git primeiro para publicar no GitHub.

---

## 🔧 Passo 1: Instalar Git

### Opção 1: Download Direto (Mais Fácil)

1. Acesse: https://git-scm.com/download/win
2. Baixe o instalador (vai baixar automaticamente)
3. Execute o arquivo `.exe` baixado
4. **Clique em "Next" várias vezes** (aceite as opções padrão)
5. **IMPORTANTE:** Na tela "Adjusting your PATH environment", escolha:
   - ✅ **"Git from the command line and also from 3rd-party software"**
6. Continue clicando "Next" até "Install"
7. Aguarde a instalação
8. Clique em "Finish"

### Opção 2: Pelo Winget (Se Tiver)

```powershell
winget install --id Git.Git -e --source winget
```

---

## ✅ Passo 2: Verificar Instalação

**Feche e abra o PowerShell novamente**, depois execute:

```powershell
git --version
```

Se aparecer algo como `git version 2.x.x`, está instalado! ✅

---

## 📤 Passo 3: Publicar no GitHub

Depois que o Git estiver instalado, siga estes passos:

### 3.1: Criar Repositório no GitHub

1. Acesse: https://github.com
2. Faça login (ou crie conta se não tiver)
3. Clique no **"+"** (canto superior direito)
4. Clique em **"New repository"**
5. Preencha:
   - **Repository name:** `barberpro`
   - **Description:** "Sistema de gestão para barbearias"
   - Escolha **Public** ou **Private**
   - **NÃO marque nada** (nem README, nem .gitignore, nem license)
6. Clique em **"Create repository"**

### 3.2: Executar Comandos no Terminal

**Abra PowerShell na pasta do projeto** e execute **um por vez**:

```powershell
# 1. Ir para a pasta do projeto
cd E:\usuarios\Felipe\Downloads\barbercu

# 2. Inicializar Git (se ainda não fez)
git init

# 3. Configurar seu nome (SUBSTITUA pelo seu nome real)
git config user.name "Seu Nome"

# 4. Configurar email (SUBSTITUA pelo seu email do GitHub)
git config user.email "seu-email@exemplo.com"

# 5. Adicionar todos os arquivos
git add .

# 6. Fazer commit inicial
git commit -m "Initial commit: BarberPro CRM"

# 7. Renomear branch para main
git branch -M main

# 8. Adicionar repositório remoto (SUBSTITUA SEU_USUARIO!)
git remote add origin https://github.com/SEU_USUARIO/barberpro.git

# 9. Enviar para o GitHub
git push -u origin main
```

**⚠️ IMPORTANTE:**
- Substitua `SEU_USUARIO` pelo seu nome de usuário do GitHub
- Substitua `seu-email@exemplo.com` pelo email que você usa no GitHub

### 3.3: Login no GitHub

Quando executar `git push`, vai pedir login:

- **Username:** Seu nome de usuário do GitHub
- **Password:** Use um **Personal Access Token** (não sua senha normal!)

---

## 🔑 Como Criar Personal Access Token

1. No GitHub, clique na sua **foto** (canto superior direito)
2. Clique em **"Settings"**
3. No menu esquerdo, clique em **"Developer settings"**
4. Clique em **"Personal access tokens"** > **"Tokens (classic)"**
5. Clique em **"Generate new token"** > **"Generate new token (classic)"**
6. Preencha:
   - **Note:** `BarberPro`
   - **Expiration:** Escolha (90 dias ou "No expiration")
   - **Scopes:** Marque **"repo"** (vai marcar tudo automaticamente)
7. Role para baixo e clique em **"Generate token"**
8. **COPIE O TOKEN** (só aparece uma vez! Exemplo: `ghp_xxxxxxxxxxxx`)
9. Use esse token como **senha** quando pedir no terminal

---

## ✅ Passo 4: Verificar

Depois de fazer push, acesse:
```
https://github.com/SEU_USUARIO/barberpro
```

Você deve ver todos os arquivos do projeto! 🎉

---

## 🔄 Para Atualizar Depois (Quando Fizer Mudanças)

```powershell
cd E:\usuarios\Felipe\Downloads\barbercu
git add .
git commit -m "Descrição das mudanças"
git push
```

---

## 🆘 Problemas Comuns

### "git não é reconhecido"
- Git não está instalado ou não está no PATH
- **Solução:** Reinstale o Git e escolha a opção "Git from the command line" na instalação
- Feche e abra o PowerShell novamente após instalar

### "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/barberpro.git
```

### "authentication failed"
- Use Personal Access Token ao invés de senha
- Verifique se o token tem permissão "repo"
- Crie um novo token se necessário

### "failed to push"
- Verifique sua conexão com internet
- Tente novamente: `git push -u origin main`

---

## 📝 Resumo Rápido

1. ✅ Instalar Git: https://git-scm.com/download/win
2. ✅ Criar conta/repositório no GitHub
3. ✅ Executar comandos git no terminal
4. ✅ Usar Personal Access Token como senha
5. ✅ Pronto! Código no GitHub 🎉

---

**Boa sorte! 💪**

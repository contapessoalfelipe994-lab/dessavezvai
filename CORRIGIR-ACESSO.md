# 🔧 Correção: Cannot GET /

## ⚠️ Problema

Você está tentando acessar a **porta 3001** (backend), mas deve acessar a **porta 3000** (frontend)!

## ✅ Solução

### Acesse:
```
http://localhost:3000
```

**NÃO** use:
```
http://localhost:3001  ❌ (Esta é só a API/backend)
```

---

## 🔍 Entendendo as Portas

- **Porta 3000** = Frontend (Vite) - O que você vê no navegador
- **Porta 3001** = Backend (API) - Só responde requisições /api/*

---

## 🚀 Se ainda não funcionar

1. **Pare tudo:**
   ```powershell
   .\PARAR-APP.ps1
   ```

2. **Inicie novamente:**
   ```powershell
   .\start-all.ps1
   ```

3. **Aguarde 5 segundos e acesse:**
   ```
   http://localhost:3000
   ```

---

## 📱 Para acessar pelo celular

Use:
```
http://SEU_IP:3000
```

(Não a porta 3001!)

---

**Resumo: Use sempre a porta 3000 para acessar o app! 🎯**

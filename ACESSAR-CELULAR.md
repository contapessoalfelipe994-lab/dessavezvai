# 📱 Como Acessar o App pelo Celular

## 🚀 Método Rápido

### 1. Verificar IP do Computador

Seu IP atual é: **26.172.32.165**

Para verificar novamente no Windows:
```powershell
ipconfig | Select-String "IPv4"
```

### 2. Conectar Celular na Mesma Rede WiFi

⚠️ **IMPORTANTE:** Seu celular e computador devem estar na **MESMA rede WiFi**!

### 3. Acessar pelo Celular

Abra o navegador do celular e acesse:

```
http://26.172.32.165:3000
```

Ou escaneie o QR Code abaixo (use um gerador de QR Code online).

---

## 🔧 Solução de Problemas

### ❌ Celular não acessa

**1. Verificar se servidores estão rodando:**
```powershell
netstat -ano | findstr ":3000 :3001"
```

**2. Verificar Firewall do Windows:**

Execute no PowerShell (como Administrador):
```powershell
New-NetFirewallRule -DisplayName "BarberPro Frontend" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow
New-NetFirewallRule -DisplayName "BarberPro Backend" -Direction Inbound -LocalPort 3001 -Protocol TCP -Action Allow
```

**3. Reiniciar servidores:**

Execute:
```powershell
.\PARAR-APP.ps1
.\INICIAR-APP.ps1
```

**4. Verificar IP novamente:**

O IP pode mudar! Verifique sempre com:
```powershell
ipconfig | Select-String "IPv4"
```

---

## 📱 Instalar App no Celular

Depois de acessar pelo navegador:

1. Na página de **Ajustes** do app
2. Toque em **"Instalar App"**
3. Siga as instruções na tela

---

## 🌐 Tornar IP Fixo (Opcional)

Para evitar que o IP mude toda vez:

1. Abra **Configurações do Windows** > **Rede e Internet**
2. Clique em **Propriedades** da sua rede WiFi
3. Role até **Configuração de IP**
4. Escolha **Editar**
5. Mude para **Manual**
6. Configure:
   - **IP:** 192.168.1.100 (ou outro disponível)
   - **Gateway:** 192.168.1.1 (verifique no seu roteador)
   - **DNS:** 8.8.8.8

---

## 💡 Dica: Criar QR Code

Use um site como https://www.qr-code-generator.com para criar um QR Code com:
```
http://26.172.32.165:3000
```

Assim é só escanear com o celular!

---

## 🆘 Ainda não funciona?

1. **Desative temporariamente o Firewall** para testar
2. **Verifique se antivírus não está bloqueando**
3. **Teste de outro dispositivo** na mesma rede
4. **Reinicie o roteador** WiFi

---

**Boa sorte! 📱✨**

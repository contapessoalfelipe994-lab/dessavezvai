# Script para permitir acesso pelo celular
Write-Host "📱 Configurando acesso pelo celular..." -ForegroundColor Cyan
Write-Host ""

# Verificar IP
$ipAddress = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object {$_.InterfaceAlias -notlike "*Loopback*" -and $_.IPAddress -notlike "169.254.*"} | Select-Object -First 1).IPAddress

if (-not $ipAddress) {
    $ipAddress = (ipconfig | Select-String "IPv4" | Select-Object -First 1).ToString() -replace ".*:\s+", ""
}

Write-Host "📍 Seu IP local: $ipAddress" -ForegroundColor Green
Write-Host ""

# Adicionar regras de firewall
Write-Host "🔥 Configurando Firewall..." -ForegroundColor Yellow

try {
    # Remover regras antigas se existirem
    netsh advfirewall firewall delete rule name="BarberPro Frontend" 2>$null | Out-Null
    netsh advfirewall firewall delete rule name="BarberPro Backend" 2>$null | Out-Null
    
    # Adicionar novas regras
    netsh advfirewall firewall add rule name="BarberPro Frontend" dir=in action=allow protocol=TCP localport=3000 2>$null | Out-Null
    netsh advfirewall firewall add rule name="BarberPro Backend" dir=in action=allow protocol=TCP localport=3001 2>$null | Out-Null
    
    Write-Host "✅ Regras de firewall configuradas!" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Execute como Administrador para configurar firewall automaticamente" -ForegroundColor Yellow
    Write-Host "   Ou configure manualmente nas Configurações do Windows" -ForegroundColor Gray
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 Para acessar pelo celular:" -ForegroundColor Yellow
Write-Host ""
Write-Host "   1. Conecte o celular na MESMA rede WiFi" -ForegroundColor White
Write-Host "   2. Abra o navegador do celular" -ForegroundColor White
Write-Host "   3. Acesse:" -ForegroundColor White
Write-Host ""
Write-Host "      http://$ipAddress:3000" -ForegroundColor Green -BackgroundColor Black
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  Se o IP mudar, execute este script novamente!" -ForegroundColor Yellow
Write-Host ""

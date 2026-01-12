# Script para iniciar o app corretamente
Write-Host "🚀 Iniciando BarberPro..." -ForegroundColor Cyan

# Verificar e matar processos antigos nas portas 3000 e 3001
Write-Host "`n🔄 Limpando processos antigos..." -ForegroundColor Yellow

$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
$port3001 = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue

if ($port3000) {
    $pid3000 = $port3000.OwningProcess
    Write-Host "Parando processo na porta 3000 (PID: $pid3000)..." -ForegroundColor Yellow
    Stop-Process -Id $pid3000 -Force -ErrorAction SilentlyContinue
}

if ($port3001) {
    $pid3001 = $port3001.OwningProcess
    Write-Host "Parando processo na porta 3001 (PID: $pid3001)..." -ForegroundColor Yellow
    Stop-Process -Id $pid3001 -Force -ErrorAction SilentlyContinue
}

Start-Sleep -Seconds 1

# Iniciar servidor backend
Write-Host "`n📡 Iniciando servidor backend (porta 3001)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run server:start" -WindowStyle Minimized

Start-Sleep -Seconds 3

# Iniciar frontend
Write-Host "🎨 Iniciando frontend (porta 3000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev" -WindowStyle Minimized

Start-Sleep -Seconds 3

Write-Host "`n✅ App iniciado com sucesso!" -ForegroundColor Green
Write-Host "`n📱 Acesse: http://localhost:3000" -ForegroundColor Cyan
Write-Host "`n⚠️  Dois novos janelas do PowerShell foram abertas - NÃO FECHE ELAS!" -ForegroundColor Yellow
Write-Host "`nPara parar tudo, execute: .\PARAR-APP.ps1" -ForegroundColor Gray

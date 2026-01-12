# Script para parar o app
Write-Host "🛑 Parando BarberPro..." -ForegroundColor Yellow

$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
$port3001 = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue

if ($port3000) {
    $pid3000 = $port3000.OwningProcess
    Write-Host "Parando frontend (porta 3000, PID: $pid3000)..." -ForegroundColor Yellow
    Stop-Process -Id $pid3000 -Force -ErrorAction SilentlyContinue
}

if ($port3001) {
    $pid3001 = $port3001.OwningProcess
    Write-Host "Parando backend (porta 3001, PID: $pid3001)..." -ForegroundColor Yellow
    Stop-Process -Id $pid3001 -Force -ErrorAction SilentlyContinue
}

# Matar todos os processos node relacionados
$nodeProcesses = Get-Process -Name node -ErrorAction SilentlyContinue
if ($nodeProcesses) {
    Write-Host "Limpando processos Node.js restantes..." -ForegroundColor Yellow
    $nodeProcesses | Stop-Process -Force -ErrorAction SilentlyContinue
}

Start-Sleep -Seconds 1

Write-Host "`n✅ Todos os processos foram parados!" -ForegroundColor Green

# Script para iniciar frontend e backend juntos

Write-Host "=== Iniciando BarberPro ===" -ForegroundColor Cyan
Write-Host ""

# Verificar e matar processos existentes na porta 3001
Write-Host "1. Verificando porta 3001..." -ForegroundColor Yellow
$processes = netstat -ano | Select-String ":3001" | Select-String "LISTENING"

if ($processes) {
    Write-Host "   Processo encontrado, finalizando..." -ForegroundColor Yellow
    $pids = $processes | ForEach-Object {
        $line = $_.Line
        $processId = ($line -split '\s+')[-1]
        if ($processId -and $processId -ne "0") {
            $processId
        }
    } | Select-Object -Unique
    
    foreach ($processId in $pids) {
        if ($processId) {
            taskkill /PID $processId /F 2>$null | Out-Null
        }
    }
    Start-Sleep -Seconds 1
}

# Iniciar servidor backend em nova janela
Write-Host "2. Iniciando servidor backend (porta 3001)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD'; Write-Host 'Servidor Backend - Porta 3001' -ForegroundColor Cyan; npm run server" -WindowStyle Normal

# Aguardar servidor iniciar
Write-Host "   Aguardando servidor iniciar..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Verificar se servidor está respondendo
$maxRetries = 5
$retryCount = 0
$serverReady = $false

while ($retryCount -lt $maxRetries -and -not $serverReady) {
    try {
        $response = Invoke-WebRequest -Uri http://localhost:3001/api/health -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
        Write-Host "   ✅ Servidor backend está rodando!" -ForegroundColor Green
        $serverReady = $true
    } catch {
        $retryCount++
        if ($retryCount -lt $maxRetries) {
            Write-Host "   Aguardando... ($retryCount/$maxRetries)" -ForegroundColor Yellow
            Start-Sleep -Seconds 2
        } else {
            Write-Host "   ⚠️  Servidor pode não ter iniciado corretamente" -ForegroundColor Yellow
        }
    }
}

# Iniciar frontend
Write-Host "3. Iniciando frontend (porta 3000)..." -ForegroundColor Green
Write-Host ""
Write-Host "=== Frontend e Backend iniciados ===" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Green
Write-Host "Backend:  http://localhost:3001" -ForegroundColor Green
Write-Host ""
Write-Host "Pressione Ctrl+C para parar o frontend" -ForegroundColor Yellow
Write-Host ""

# Iniciar frontend (este processo fica ativo)
npm run dev

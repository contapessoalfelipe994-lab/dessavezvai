# Script para verificar se o servidor está rodando

Write-Host "Verificando status do servidor..." -ForegroundColor Cyan

# Verificar se há processo na porta 3001
$processes = netstat -ano | Select-String ":3001" | Select-String "LISTENING"

if ($processes) {
    Write-Host "Processo encontrado na porta 3001" -ForegroundColor Yellow
    
    # Extrair PIDs
    $pids = $processes | ForEach-Object {
        $line = $_.Line
        $processId = ($line -split '\s+')[-1]
        if ($processId -and $processId -ne "0") {
            $processId
        }
    } | Select-Object -Unique
    
    foreach ($processId in $pids) {
        if ($processId) {
            $proc = Get-Process -Id $processId -ErrorAction SilentlyContinue
            if ($proc) {
                Write-Host "PID: $processId - Processo: $($proc.ProcessName)" -ForegroundColor Green
            }
        }
    }
    
    # Testar se o servidor está respondendo
    Write-Host "`nTestando conexao..." -ForegroundColor Cyan
    try {
        $response = Invoke-WebRequest -Uri http://localhost:3001/api/health -UseBasicParsing -TimeoutSec 5
        Write-Host "✅ Servidor esta respondendo!" -ForegroundColor Green
        Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
        Write-Host "Resposta: $($response.Content)" -ForegroundColor Green
    } catch {
        Write-Host "❌ Servidor nao esta respondendo: $_" -ForegroundColor Red
        Write-Host "O processo pode estar travado. Tente reiniciar com: npm run server:kill" -ForegroundColor Yellow
    }
} else {
    Write-Host "❌ Nenhum servidor rodando na porta 3001" -ForegroundColor Red
    Write-Host "Inicie o servidor com: npm run server:start" -ForegroundColor Yellow
}

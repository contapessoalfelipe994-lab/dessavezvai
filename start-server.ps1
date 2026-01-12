# Script para iniciar o servidor BarberPro
# Mata processos existentes na porta 3001 e inicia o servidor

Write-Host "Verificando porta 3001..." -ForegroundColor Cyan

# Encontrar processos usando a porta 3001
$processes = netstat -ano | Select-String ":3001" | Select-String "LISTENING"

if ($processes) {
    Write-Host "Processo encontrado na porta 3001!" -ForegroundColor Yellow
    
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
            Write-Host "Finalizando processo PID: $processId" -ForegroundColor Red
            taskkill /PID $processId /F 2>$null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Processo $processId finalizado com sucesso!" -ForegroundColor Green
            }
        }
    }
    
    # Aguardar um pouco para a porta ser liberada
    Start-Sleep -Seconds 1
} else {
    Write-Host "Porta 3001 esta livre!" -ForegroundColor Green
}

Write-Host "`nIniciando servidor..." -ForegroundColor Cyan
Write-Host "Servidor rodando em http://localhost:3001" -ForegroundColor Green
Write-Host "`nPressione Ctrl+C para parar o servidor`n" -ForegroundColor Yellow

# Iniciar o servidor
npm run server

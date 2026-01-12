# Script para matar processos do servidor na porta 3001

Write-Host "Procurando processos na porta 3001..." -ForegroundColor Cyan

# Encontrar processos usando a porta 3001
$processes = netstat -ano | Select-String ":3001" | Select-String "LISTENING"

if ($processes) {
    Write-Host "Processo(s) encontrado(s) na porta 3001!" -ForegroundColor Yellow
    
    # Extrair PIDs
    $pids = $processes | ForEach-Object {
        $line = $_.Line
        $processId = ($line -split '\s+')[-1]
        if ($processId -and $processId -ne "0") {
            $processId
        }
    } | Select-Object -Unique
    
    $killed = 0
    foreach ($processId in $pids) {
        if ($processId) {
            Write-Host "Finalizando processo PID: $processId" -ForegroundColor Red
            taskkill /PID $processId /F 2>$null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "Processo $processId finalizado!" -ForegroundColor Green
                $killed++
            } else {
                Write-Host "Erro ao finalizar processo $processId" -ForegroundColor Red
            }
        }
    }
    
    if ($killed -gt 0) {
        Write-Host "`n$killed processo(s) finalizado(s) com sucesso!" -ForegroundColor Green
    }
} else {
    Write-Host "Nenhum processo encontrado na porta 3001" -ForegroundColor Green
}

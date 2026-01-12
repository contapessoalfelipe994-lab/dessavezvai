# Script para publicar o app localmente
Write-Host "🚀 Preparando publicação do BarberPro..." -ForegroundColor Yellow

# Passo 1: Build do frontend
Write-Host "📦 Construindo frontend..." -ForegroundColor Cyan
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao fazer build do frontend!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Build concluído com sucesso!" -ForegroundColor Green

# Passo 2: Verificar se a pasta dist existe
if (-not (Test-Path "dist")) {
    Write-Host "❌ Pasta dist não encontrada!" -ForegroundColor Red
    exit 1
}

# Passo 3: Configurar ambiente de produção
$env:NODE_ENV = "production"

Write-Host ""
Write-Host "✅ App pronto para produção!" -ForegroundColor Green
Write-Host ""
Write-Host "Para iniciar o servidor, execute:" -ForegroundColor Yellow
Write-Host "  npm start" -ForegroundColor White
Write-Host ""
Write-Host "O app estará disponível em: http://localhost:3001" -ForegroundColor Cyan
Write-Host ""

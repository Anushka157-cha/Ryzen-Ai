# Setup script for AI UI Generator (Windows PowerShell)
# Run this script to set up your development environment

Write-Host "🚀 AI UI Generator - Setup Script" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js installation
Write-Host "📦 Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Check npm installation
Write-Host "📦 Checking npm installation..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✅ npm installed: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ npm is not installed" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Install dependencies
Write-Host "📥 Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}
Write-Host ""

# Setup environment file
Write-Host "🔧 Setting up environment file..." -ForegroundColor Yellow
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    Write-Host "✅ Created .env file" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠️  IMPORTANT: Add your OpenAI API key to .env file" -ForegroundColor Yellow
    Write-Host "   Open .env and set: OPENAI_API_KEY=your_key_here" -ForegroundColor Yellow
    Write-Host ""
} else {
    Write-Host "ℹ️  .env file already exists" -ForegroundColor Blue
    Write-Host ""
}

# Check if API key is set
$envContent = Get-Content .env -ErrorAction SilentlyContinue
if ($envContent -match "your_openai_api_key_here") {
    Write-Host "⚠️  WARNING: OpenAI API key not configured" -ForegroundColor Yellow
    Write-Host "   Please edit .env and add your API key" -ForegroundColor Yellow
    Write-Host ""
}

# Initialize git if not already initialized
Write-Host "📝 Checking Git repository..." -ForegroundColor Yellow
if (-not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
    git add .
    git commit -m "Initial commit: AI UI Generator"
    git branch -M main
    Write-Host "✅ Git repository initialized" -ForegroundColor Green
    Write-Host ""
    Write-Host "ℹ️  To push to GitHub:" -ForegroundColor Blue
    Write-Host "   git remote add origin <your-repo-url>" -ForegroundColor Gray
    Write-Host "   git push -u origin main" -ForegroundColor Gray
    Write-Host ""
} else {
    Write-Host "✅ Git repository already initialized" -ForegroundColor Green
    Write-Host ""
}

# Final instructions
Write-Host "✨ Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Add your OpenAI API key to .env file" -ForegroundColor White
Write-Host "2. Run: npm run dev" -ForegroundColor White
Write-Host "3. Open: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Cyan
Write-Host "   - README.md - Full project overview" -ForegroundColor White
Write-Host "   - QUICKSTART.md - Quick setup guide" -ForegroundColor White
Write-Host "   - EXAMPLES.md - Usage examples" -ForegroundColor White
Write-Host "   - DEPLOYMENT.md - Deployment guide" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🎉" -ForegroundColor Green

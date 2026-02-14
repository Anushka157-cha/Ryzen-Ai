#!/bin/bash

# Setup script for AI UI Generator
# This script helps you get started quickly

echo "🚀 AI UI Generator - Setup Script"
echo "=================================="
echo ""

# Check Node.js installation
echo "📦 Checking Node.js installation..."
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js installed: $NODE_VERSION"
echo ""

# Check npm installation
echo "📦 Checking npm installation..."
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed"
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm installed: $NPM_VERSION"
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo ""

# Setup environment file
echo "🔧 Setting up environment file..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file"
    echo ""
    echo "⚠️  IMPORTANT: Add your OpenAI API key to .env file"
    echo "   Open .env and set: OPENAI_API_KEY=your_key_here"
    echo ""
else
    echo "ℹ️  .env file already exists"
    echo ""
fi

# Check if API key is set
if grep -q "your_openai_api_key_here" .env 2>/dev/null; then
    echo "⚠️  WARNING: OpenAI API key not configured"
    echo "   Please edit .env and add your API key"
    echo ""
fi

# Initialize git if not already initialized
echo "📝 Checking Git repository..."
if [ ! -d .git ]; then
    echo "Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: AI UI Generator"
    git branch -M main
    echo "✅ Git repository initialized"
    echo ""
    echo "ℹ️  To push to GitHub:"
    echo "   git remote add origin <your-repo-url>"
    echo "   git push -u origin main"
    echo ""
else
    echo "✅ Git repository already initialized"
    echo ""
fi

# Final instructions
echo "✨ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your OpenAI API key to .env file"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full project overview"
echo "   - QUICKSTART.md - Quick setup guide"
echo "   - EXAMPLES.md - Usage examples"
echo "   - DEPLOYMENT.md - Deployment guide"
echo ""
echo "Happy coding! 🎉"

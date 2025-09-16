#!/bin/bash

# ADMINT n8n Setup Script
echo "🚀 Setting up n8n for ADMINT..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Create directories
echo "📁 Creating directories..."
mkdir -p n8n-data
mkdir -p n8n-workflows

# Copy workflow files
echo "📋 Copying workflow files..."
cp n8n-workflows/*.json n8n-data/

# Start n8n
echo "🚀 Starting n8n..."
docker-compose up -d

# Wait for n8n to start
echo "⏳ Waiting for n8n to start..."
sleep 10

# Check if n8n is running
if curl -s http://localhost:5678/healthz > /dev/null; then
    echo "✅ n8n is running successfully!"
    echo "🌐 Access n8n at: http://localhost:5678"
    echo "👤 Username: admin"
    echo "🔑 Password: your_secure_password (change this in docker-compose.yml)"
else
    echo "❌ n8n failed to start. Check the logs with: docker-compose logs n8n"
fi

echo ""
echo "📝 Next steps:"
echo "1. Access n8n at http://localhost:5678"
echo "2. Import the workflow files from n8n-workflows directory"
echo "3. Configure API credentials for Gemini, Flux AI, etc."
echo "4. Activate the workflows"
echo ""
echo "🔗 For more information, see the README.md file"
#!/bin/bash

echo "🔍 Verificando si Redis está corriendo..."

# Verificar si Redis está corriendo
if redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis ya está corriendo en localhost:6379"
else
    echo "❌ Redis no está corriendo"
    echo "🐳 Intentando iniciar Redis con Docker..."
    
    # Verificar si Docker está disponible
    if command -v docker &> /dev/null; then
        echo "🚀 Iniciando Redis con Docker Compose..."
        docker-compose up -d redis
        
        # Esperar a que Redis esté listo
        echo "⏳ Esperando a que Redis esté listo..."
        for i in {1..30}; do
            if redis-cli ping > /dev/null 2>&1; then
                echo "✅ Redis está listo!"
                break
            fi
            sleep 1
        done
    else
        echo "❌ Docker no está disponible"
        echo "📋 Opciones para instalar Redis:"
        echo "   1. macOS: brew install redis && brew services start redis"
        echo "   2. Ubuntu: sudo apt update && sudo apt install redis-server"
        echo "   3. Docker: docker run -d -p 6379:6379 --name redis redis:alpine"
        exit 1
    fi
fi

echo "🎉 ¡Redis está listo para usar!" 
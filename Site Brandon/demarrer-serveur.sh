#!/bin/bash
# Script pour démarrer rapidement le serveur Brandon sur Linux/Mac

clear
echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║         SITE BRANDON - Démarrage du Serveur               ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé!"
    echo ""
    echo "📥 Installez Node.js depuis: https://nodejs.org"
    echo ""
    exit 1
fi

echo "✅ Node.js détecté: $(node --version)"
echo ""

# Vérifier si npm install est nécessaire
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances (première fois)..."
    npm install
    echo ""
fi

echo "🚀 Démarrage du serveur..."
echo ""
echo "📍 Accédez à: http://localhost:3000"
echo "📊 Messages: http://localhost:3000/messages.html"
echo ""
echo "Pour arrêter le serveur, appuyez sur Ctrl+C"
echo ""

npm start

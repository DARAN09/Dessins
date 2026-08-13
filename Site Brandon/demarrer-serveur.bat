@echo off
REM Script pour démarrer rapidement le serveur Brandon
REM Exécutez ce fichier en double-cliquant

cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║         SITE BRANDON - Démarrage du Serveur               ║
echo ╚════════════════════════════════════════════════════════════╝
echo.

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js n'est pas installé!
    echo.
    echo 📥 Téléchargez Node.js depuis: https://nodejs.org
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js détecté
echo.

REM Vérifier si npm install est nécessaire
if not exist "node_modules" (
    echo 📦 Installation des dépendances (première fois)...
    call npm install
    echo.
)

echo 🚀 Démarrage du serveur...
echo.
echo 📍 Accédez à: http://localhost:3000
echo 📊 Messages: http://localhost:3000/messages.html
echo.
echo Pour arrêter le serveur, appuyez sur Ctrl+C
echo.

call npm start

pause

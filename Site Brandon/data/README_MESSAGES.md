#!/usr/bin/env node

/**
 * Script pour afficher les messages de contact stockés dans le localStorage
 * Utilisation: 
 * 1. Ouvrez le site dans votre navigateur (http://localhost:8000 ou simplement ouvrez index.html)
 * 2. Ouvrez la console du navigateur (F12)
 * 3. Copiez ce code dans la console et exécutez-le
 */

// Option 1: Dans la console du navigateur (F12), exécutez ce code:
// console.log(JSON.parse(localStorage.getItem('messages_contact') || '[]'));

console.log(`
╔════════════════════════════════════════════════════════════════════╗
║          GUIDE - CONSULTER LES MESSAGES DANS VS CODE              ║
╚════════════════════════════════════════════════════════════════════╝

📍 MÉTHODE 1: Console du Navigateur (Recommandé)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Ouvrez index.html dans votre navigateur
2. Appuyez sur F12 (ou Ctrl+Maj+I) pour ouvrir la console
3. Collez ce code et appuyez sur Entrée:
   
   console.log(JSON.parse(localStorage.getItem('messages_contact') || '[]'));

4. Vous verrez tous les messages affichés
5. Copiez-collez le JSON dans VS Code dans le fichier data/messages.json

📍 MÉTHODE 2: Exporter depuis la page Messages
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Ouvrez messages.html dans votre navigateur
2. Cliquez sur le bouton "📥 Exporter les messages (JSON)"
3. Le fichier JSON est téléchargé
4. Ouvrez ce fichier dans VS Code

📍 MÉTHODE 3: Vue en Direct dans VS Code
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Consultez le fichier: data/messages.json
- Les messages seront disponibles là une fois exportés

⚡ ASTUCE:
- Si vous avez Node.js installé, vous pouvez:
  1. Créer un fichier server.js (voir fichier fourni)
  2. Exécuter: node server.js
  3. Accéder à http://localhost:3000/api/messages
  4. Les messages seront affichés en JSON
`);

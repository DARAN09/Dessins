/**
 * Serveur Node.js optionnel pour consulter les messages
 * Installation: npm install express cors
 * Utilisation: node server.js
 * Puis accédez à: http://localhost:3000/messages.html
 */

const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');

// Middleware
app.use(cors());
app.use(express.static(__dirname));
app.use(express.json());

// API pour obtenir les messages
app.get('/api/messages', (req, res) => {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf-8');
            const messages = JSON.parse(data);
            res.json({
                success: true,
                count: messages.length,
                messages: messages
            });
        } else {
            res.json({
                success: true,
                count: 0,
                messages: []
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// API pour sauvegarder un message
app.post('/api/messages', (req, res) => {
    try {
        const { nom, email, message } = req.body;
        
        if (!nom || !email || !message) {
            return res.status(400).json({
                success: false,
                error: 'Tous les champs sont obligatoires'
            });
        }
        
        // Créer le dossier data s'il n'existe pas
        const dataDir = path.join(__dirname, 'data');
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
        
        // Lire les messages existants
        let messages = [];
        if (fs.existsSync(DATA_FILE)) {
            const data = fs.readFileSync(DATA_FILE, 'utf-8');
            messages = JSON.parse(data);
        }
        
        // Ajouter le nouveau message
        const newMessage = {
            nom,
            email,
            message,
            date: new Date().toLocaleDateString('fr-FR'),
            heure: new Date().toLocaleTimeString('fr-FR'),
            timestamp: new Date().toISOString()
        };
        
        messages.push(newMessage);
        
        // Sauvegarder dans le fichier JSON
        fs.writeFileSync(DATA_FILE, JSON.stringify(messages, null, 2));
        
        // Log de confirmation
        console.log(`\n✅ NOUVEAU MESSAGE REÇU!`);
        console.log(`   De: ${nom} (${email})`);
        console.log(`   Date: ${newMessage.date} ${newMessage.heure}`);
        console.log(`   Message: ${message.substring(0, 50)}...`);
        console.log(`   📁 Sauvegardé dans: data/messages.json`);
        console.log(`   📊 Total de messages: ${messages.length}\n`);
        
        res.json({
            success: true,
            message: '✅ Message reçu et sauvegardé automatiquement dans data/messages.json',
            data: newMessage,
            totalMessages: messages.length
        });
    } catch (error) {
        console.error('❌ Erreur lors de la sauvegarde:', error.message);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Démarrer le serveur
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════════════════╗
║        Serveur Brandon - Messages de Contact                       ║
╚════════════════════════════════════════════════════════════════════╝

✅ Serveur démarré sur: http://localhost:${PORT}

📍 Pages disponibles:
   - Site principal: http://localhost:${PORT}
   - Messages reçus: http://localhost:${PORT}/messages.html
   - API Messages: http://localhost:${PORT}/api/messages

📝 Données sauvegardées dans: data/messages.json

💡 Pour arrêter le serveur, appuyez sur Ctrl+C
    `);
});

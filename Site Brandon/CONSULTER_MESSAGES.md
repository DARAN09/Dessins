# 📬 Guide - Consulter les messages de contact dans VS Code

Voici **3 méthodes** pour consulter les messages de contact reçus:

---

## 🔹 MÉTHODE 1: Console du Navigateur (La Plus Simple)

### Étapes:
1. **Ouvrez le site** dans votre navigateur (clic droit sur `index.html` → Ouvrir avec navigateur)
2. **Appuyez sur F12** pour ouvrir les outils de développement
3. **Allez dans l'onglet "Console"**
4. **Exécutez cette commande:**
```javascript
console.log(JSON.parse(localStorage.getItem('messages_contact') || '[]'))
```

5. **Vous verrez tous les messages affichés!** ✅

**Avantage:** Aucune installation requise, fonctionne immédiatement

---

## 🔹 MÉTHODE 2: Page Messages.html

### Étapes:
1. **Ouvrez `messages.html`** dans votre navigateur
2. Vous verrez tous les messages reçus affichés en cartes
3. **Cliquez sur "📥 Exporter les messages (JSON)"**
4. Un fichier JSON est téléchargé
5. **Ouvrez ce fichier dans VS Code** pour le consulter

**Avantage:** Interface visuelle, export facile

---

## 🔹 MÉTHODE 3: Serveur Local Node.js (Avancé)

### Installation:
1. **Installez Node.js** depuis [nodejs.org](https://nodejs.org) (si pas déjà installé)
2. **Ouvrez un terminal** dans le dossier du site Brandon
3. **Exécutez:**
```bash
npm install
```

4. **Démarrez le serveur:**
```bash
npm start
```

5. **Ouvrez votre navigateur** et allez à:
```
http://localhost:3000
```

### Consulter les messages:
- **Page des messages:** http://localhost:3000/messages.html
- **API JSON:** http://localhost:3000/api/messages (affiche les données brutes)

**Fichier de données:** `data/messages.json` (automatiquement sauvegardé)

**Avantage:** Les messages sont persistants, consultables via API

---

## 💡 Bonus: Affichage en Temps Réel

Quand un visiteur soumet un message:
- ✅ Un message s'affiche dans la **console du navigateur** (F12)
- ✅ Les données sont affichées en table
- ✅ Vous pouvez copier/coller directement dans VS Code

---

## 📊 Format des Messages

Les messages sont stockés sous cette forme:

```json
[
  {
    "nom": "Jean Dupont",
    "email": "jean@example.com",
    "message": "Votre travail est magnifique!",
    "date": "13/08/2026",
    "heure": "14:30:25",
    "timestamp": "2026-08-13T14:30:25.123Z"
  }
]
```

---

## 🎯 Résumé

| Méthode | Facilité | Installation | Temps |
|---------|----------|--------------|-------|
| Console | ⭐⭐⭐⭐⭐ | Aucune | 30s |
| Messages.html | ⭐⭐⭐⭐ | Aucune | 1min |
| Serveur Node.js | ⭐⭐⭐ | npm install | 2min |

---

## ❓ FAQ

**Q: Les messages sont-ils sauvegardés de façon permanente?**  
A: Oui, dans le localStorage du navigateur. Chaque visiteur a ses propres données.

**Q: Puis-je voir les messages depuis VS Code directement?**  
A: Oui, exportez-les depuis la page `messages.html` ou consultez `data/messages.json` (avec la Méthode 3)

**Q: Comment faire recevoir les messages par email?**  
A: Consultez `CONFIGURATION_EMAIL.md` pour configurer EmailJS

**Q: Comment supprimer les messages?**  
A: Ouvrez la console (F12) et exécutez:
```javascript
localStorage.removeItem('messages_contact')
```

---

**Besoin d'aide?** Consultez `CONFIGURATION_EMAIL.md` pour l'envoi d'emails! 📧

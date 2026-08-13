# Configuration EmailJS pour l'envoi d'emails

Votre site web sauvegarde maintenant tous les messages de contact **localement** dans le navigateur. Pour aussi **recevoir les messages par email**, suivez ces étapes :

## Étape 1 : Créer un compte EmailJS (gratuit)
1. Allez sur [https://www.emailjs.com](https://www.emailjs.com)
2. Cliquez sur "Sign Up" et créez un compte gratuit
3. Confirmez votre email

## Étape 2 : Ajouter votre service email
1. Dans le tableau de bord, allez à **Email Services**
2. Cliquez sur **Add Service**
3. Choisissez votre fournisseur (Gmail, Outlook, Yahoo, etc.)
4. Suivez les instructions pour connecter votre email
5. Notez le **Service ID** (ex: `service_xxxxxxxxx`)

## Étape 3 : Créer un template d'email
1. Allez à **Email Templates**
2. Cliquez sur **Create New Template**
3. Nommez-le `template_brandon`
4. Remplacez le contenu par :

```
Subject: Nouveau message de {{nom}}

De: {{nom}}
Email: {{email}}
Date: {{date}}

Message:
{{message}}
```

5. Notez le **Template ID** (ex: `template_xxxxxxxxx`)

## Étape 4 : Obtenir votre clé publique
1. Allez à **Account** 
2. Copiez votre **Public Key**

## Étape 5 : Mettre à jour le site
1. Ouvrez `index.html`
2. Trouvez cette ligne :
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   ```
3. Remplacez `YOUR_PUBLIC_KEY` par votre clé publique

4. Trouvez cette ligne dans `script.js` :
   ```javascript
   emailjs.send('service_brandon', 'template_brandon', {
   ```
5. Remplacez `service_brandon` par votre Service ID
6. Remplacez `template_brandon` par votre Template ID

## Résultat
✅ Les messages seront maintenant :
- Sauvegardés localement dans le navigateur
- Envoyés à votre email en temps réel

## Besoin d'aide ?
- [Documentation EmailJS](https://www.emailjs.com/docs/)
- [Support EmailJS](https://dashboard.emailjs.com/)

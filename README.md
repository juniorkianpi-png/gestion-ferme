# 🐔 Application de Gestion de Ferme de Poulets

## 📋 Description
Application web complète pour gérer une ferme de poulets avec gestion des fermiers, vétérinaires, vendeurs, clients, bandes de poulets, commandes, etc.

## 📁 Structure du Projet

```
ferme_poulets/
├── index.html              # Page principale HTML
├── style.css               # Styles CSS
├── script.js               # Logique JavaScript
├── config.php              # Configuration de la base de données
├── api.php                 # API pour les opérations CRUD
├── base_de_donnees.sql     # Script de création de la base de données
└── README.md               # Ce fichier
```

## 🚀 Installation et Configuration

### 1. Configuration de WARM Server (Wamp/Xampp)

1. **Installer WARM Server** (Apache + MySQL + PHP)
2. **Localiser le dossier htdocs** : `C:\wamp\www` ou `C:\xampp\htdocs`
3. **Placer le projet** dans ce dossier

### 2. Créer la Base de Données

1. Ouvrir **phpMyAdmin** : `http://localhost/phpmyadmin`
2. Aller à l'onglet **SQL**
3. Copier et exécuter le contenu du fichier `base_de_donnees.sql`
4. Ou utiliser la ligne de commande MySQL :

```bash
mysql -u root -p < base_de_donnees.sql
```

### 3. Configurer la Connexion

1. Ouvrir `config.php`
2. Modifier les paramètres si nécessaire :

```php
define('DB_HOST', 'localhost');    // Hôte MySQL
define('DB_USER', 'root');         // Utilisateur MySQL
define('DB_PASS', '');             // Mot de passe MySQL (vide par défaut)
define('DB_NAME', 'ferme_poulets'); // Nom de la base
```

### 4. Accéder à l'Application

Ouvrir votre navigateur et aller à :
```
http://localhost/ferme_poulets/index.html
```

## 📊 Classes et Tables

### 13 Tables principales :

1. **Ferme** : Informations de la ferme (nom, localisation, capacité)
2. **Fermier** : Personnel de la ferme
3. **Vétérinaire** : Professionnels vétérinaires
4. **Vendeur** : Équipe de vente
5. **Client** : Clients de l'application
6. **Bâtiment** : Structures de la ferme
7. **Bande** : Groupes de poulets arrivés ensemble
8. **Équipement** : Matériel et équipements
9. **Fournisseur** : Fournisseurs de matériel/aliments
10. **Aliment** : Stock d'aliments
11. **Magasin** : Stockage et inventaire
12. **Commande** : Commandes des clients
13. **Prophylaxie** : Traitements et prévention

## 🎯 Fonctionnalités

### Pour chaque classe, vous pouvez :

- ✅ **Ajouter** : Créer un nouvel élément
- ✅ **Modifier** : Éditer un élément existant
- ✅ **Supprimer** : Supprimer un élément
- ✅ **Afficher** : Voir tous les éléments dans un tableau

### Interface :

- Menu de navigation avec 13 catégories
- Tableau dynamique affichant tous les éléments
- Bouton "Ajouter" pour créer un nouvel élément
- Actions "Modifier" et "Supprimer" pour chaque ligne
- Modal de formulaire pour ajouter/modifier
- Validation simple des données

## 💻 Utilisation

1. **Cliquer** sur une catégorie dans le menu (ex: Fermier, Client, etc.)
2. **Voir** tous les éléments de cette catégorie dans le tableau
3. **Ajouter** : Cliquer le bouton "Ajouter" et remplir le formulaire
4. **Modifier** : Cliquer "Modifier" dans le tableau
5. **Supprimer** : Cliquer "Supprimer" et confirmer

## 🛠️ Technologies Utilisées

- **HTML5** : Structure
- **CSS3** : Styling moderne avec gradient
- **JavaScript** : Interactivité et appels AJAX
- **PHP** : Backend et API
- **MySQL** : Base de données
- **Fetch API** : Communication client-serveur

## 🔒 Sécurité

⚠️ **Important pour la production :**
- Utiliser des requêtes préparées (Prepared Statements)
- Implémenter une authentification utilisateur
- Valider et nettoyer tous les inputs côté serveur
- Utiliser HTTPS
- Implémenter des permissions d'utilisateur

Pour ce projet de débutant, c'est simplifié pour faciliter l'apprentissage.

## 📝 Exemple d'Utilisation

1. Démarrer WARM Server
2. Naviguer vers l'application
3. Cliquer sur "Fermier"
4. Cliquer "+ Ajouter"
5. Remplir le formulaire :
   - Nom : Ahmed Saidi
   - Email : ahmed@ferme.com
   - Téléphone : 0123456789
   - Date d'embauche : 2024-01-15
   - ID Ferme : 1
6. Cliquer "Enregistrer"
7. Le nouvel élément apparaît dans le tableau

## 🐛 Dépannage

### Erreur : "Erreur de connexion"
- Vérifier que MySQL est démarré
- Vérifier les paramètres dans `config.php`

### Aucune donnée n'apparaît
- Vérifier que la base de données est créée
- Vérifier que le script SQL a été exécuté

### Le formulaire ne fonctionne pas
- Vérifier la console du navigateur (F12)
- Vérifier les logs PHP du serveur

## 📚 Apprentissage

Ce projet vous permet d'apprendre :
- ✅ Créer une base de données MySQL
- ✅ Écrire une API PHP
- ✅ Manipuler le DOM avec JavaScript
- ✅ Utiliser Fetch API
- ✅ Gérer des formulaires
- ✅ Design responsif avec CSS

## 📧 Support

Pour des questions, consultez la documentation :
- [PHP](https://www.php.net/manual/)
- [MySQL](https://dev.mysql.com/doc/)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/)

---

**Bon développement ! 🚀**

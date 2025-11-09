# 📝 Application Todo Moderne

Une application de gestion de tâches (todo list) moderne, responsive et élégante, développée en HTML, CSS et JavaScript vanilla. Cette application permet aux utilisateurs de gérer efficacement leurs tâches quotidiennes avec une interface utilisateur intuitive et un design contemporain.

![HTML](https://img.shields.io/badge/HTML-5-orange)
![CSS](https://img.shields.io/badge/CSS-3-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Fonctionnalités

### Fonctionnalités principales
- ✅ **Ajouter des tâches** - Création rapide de nouvelles tâches
- ✏️ **Modifier des tâches** - Édition facile via une modale intuitive
- 🗑️ **Supprimer des tâches** - Suppression avec confirmation
- ✔️ **Marquer comme terminé** - Cocher/décocher les tâches complétées
- 🔍 **Filtres** - Visualiser toutes, actives ou terminées
- 📊 **Statistiques** - Compteurs en temps réel (total, actives, terminées)
- 💾 **Persistance locale** - Sauvegarde automatique dans le localStorage
- 🎨 **Design moderne** - Interface élégante avec animations fluides
- 📱 **Responsive** - Adapté à tous les appareils (mobile, tablette, desktop)

### Caractéristiques techniques
- Design avec effet glassmorphism
- Animations et transitions fluides
- Gradient animé en arrière-plan
- Mode sombre préparé (via préférences système)
- Accessibilité améliorée (support réduit-motion)
- Optimisé pour les écrans tactiles

## 🚀 Démarrage rapide

### Prérequis
Aucun prérequis ! Cette application fonctionne directement dans un navigateur web moderne.

### Installation

1. **Cloner ou télécharger le projet**
   ```bash
   git clone <url-du-repo>
   cd todo-app
   ```

2. **Ouvrir l'application**
   - Ouvrez simplement le fichier `index.html` dans votre navigateur web
   - Ou utilisez un serveur local (recommandé) :
     ```bash
     # Avec Python
     python -m http.server 8000
     
     # Avec Node.js (http-server)
     npx http-server
     
     # Avec PHP
     php -S localhost:8000
     ```

3. **Accéder à l'application**
   - Ouvrez votre navigateur et allez à `http://localhost:8000`

## 📖 Utilisation

### Ajouter une tâche
1. Tapez votre tâche dans le champ de saisie
2. Cliquez sur "Ajouter" ou appuyez sur Entrée
3. La tâche apparaît immédiatement dans la liste

### Modifier une tâche
1. Cliquez sur le bouton "Modifier" à côté de la tâche
2. Modifiez le texte dans la modale qui s'ouvre
3. Cliquez sur "Enregistrer" ou appuyez sur Entrée

### Supprimer une tâche
1. Cliquez sur le bouton "Supprimer" à côté de la tâche
2. Confirmez la suppression dans la boîte de dialogue

### Marquer une tâche comme terminée
1. Cochez la case à côté de la tâche
2. La tâche est automatiquement marquée comme terminée
3. Décochez pour la réactiver

### Filtrer les tâches
- **Toutes** - Affiche toutes les tâches
- **Actives** - Affiche uniquement les tâches non terminées
- **Terminées** - Affiche uniquement les tâches complétées

## 🏗️ Structure du projet

```
todo-app/
│
├── index.html          # Structure HTML principale
├── style.css           # Styles CSS avec design moderne
├── script.js           # Logique JavaScript de l'application
└── README.md           # Documentation du projet
```

## 🛠️ Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables CSS, flexbox, grid, animations
- **JavaScript (ES6+)** - Logique de l'application
- **localStorage API** - Persistance des données
- **Google Fonts (Inter)** - Typographie moderne

## 🎨 Caractéristiques du design

- **Glassmorphism** - Effet de verre dépoli sur le conteneur principal
- **Gradient animé** - Arrière-plan avec animation fluide
- **Variables CSS** - Système de design cohérent
- **Animations** - Transitions fluides et professionnelles
- **Responsive Design** - Adapté à toutes les tailles d'écran
- **Mode sombre** - Préparé pour les préférences système

## 📱 Compatibilité

- ✅ Chrome/Edge (dernière version)
- ✅ Firefox (dernière version)
- ✅ Safari (dernière version)
- ✅ Opéra (dernière version)
- ✅ Navigateurs mobiles (iOS Safari, Chrome Mobile)

## 🔧 Personnalisation

### Modifier les couleurs
Les couleurs peuvent être facilement modifiées via les variables CSS dans `style.css` :

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #10b981;
    /* ... autres variables */
}
```

### Modifier les polices
La police peut être changée en modifiant l'import Google Fonts dans `index.html` et la propriété `font-family` dans `style.css`.

## 📝 Notes de développement

- Les données sont stockées localement dans le navigateur (localStorage)
- Aucune dépendance externe requise (sauf Google Fonts)
- Code vanilla JavaScript (pas de frameworks)
- Compatible avec les navigateurs modernes

## 🐛 Problèmes connus

Aucun problème connu pour le moment. Si vous rencontrez un bug, n'hésitez pas à ouvrir une issue.

## 🔮 Améliorations futures

- [ ] Mode sombre manuel
- [ ] Catégories/Tags pour les tâches
- [ ] Dates d'échéance
- [ ] Priorités (haute, moyenne, basse)
- [ ] Recherche de tâches
- [ ] Tri des tâches (date, alphabétique, priorité)
- [ ] Export/Import des tâches (JSON)
- [ ] Synchronisation cloud
- [ ] Notifications
- [ ] Rappels

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 👨‍💻 Auteur

Développé avec ❤️ pour une gestion efficace des tâches quotidiennes.

## 🙏 Remerciements

- Google Fonts pour la police Inter
- Communauté open source pour l'inspiration

---

**Profitez de votre application Todo ! 🎉**

# 📋 Spécifications du Projet - Application Todo

## 1. Vue d'ensemble du projet

### 1.1 Objectif
Développer une application web de gestion de tâches (todo list) moderne, intuitive et responsive qui permet aux utilisateurs de gérer efficacement leurs tâches quotidiennes.

### 1.2 Portée
Application front-end uniquement, fonctionnant entièrement dans le navigateur avec stockage local des données.

### 1.3 Public cible
- Utilisateurs individuels cherchant à organiser leurs tâches
- Compatible avec tous les appareils (desktop, tablette, mobile)
- Accessible à tous les niveaux d'utilisateurs

## 2. Exigences fonctionnelles

### 2.1 Gestion des tâches

#### 2.1.1 Ajout de tâches
- **Description** : L'utilisateur doit pouvoir ajouter une nouvelle tâche
- **Critères d'acceptation** :
  - Champ de saisie visible et accessible
  - Validation : la tâche ne peut pas être vide
  - Limite de caractères : 200 caractères maximum
  - Ajout via bouton ou touche Entrée
  - La tâche apparaît immédiatement dans la liste
  - Le champ de saisie est vidé après ajout

#### 2.1.2 Modification de tâches
- **Description** : L'utilisateur doit pouvoir modifier une tâche existante
- **Critères d'acceptation** :
  - Bouton "Modifier" visible pour chaque tâche
  - Ouverture d'une modale avec le texte actuel
  - Possibilité de modifier le texte
  - Sauvegarde via bouton ou touche Entrée
  - Annulation via bouton ou touche Échap
  - Fermeture de la modale en cliquant en dehors

#### 2.1.3 Suppression de tâches
- **Description** : L'utilisateur doit pouvoir supprimer une tâche
- **Critères d'acceptation** :
  - Bouton "Supprimer" visible pour chaque tâche
  - Confirmation avant suppression
  - La tâche est retirée de la liste après confirmation
  - Les statistiques sont mises à jour

#### 2.1.4 Marquage comme terminé
- **Description** : L'utilisateur doit pouvoir marquer une tâche comme terminée/incomplète
- **Critères d'acceptation** :
  - Case à cocher visible pour chaque tâche
  - Coche/décoche change l'état de la tâche
  - Tâche terminée : texte barré, opacité réduite
  - Mise à jour automatique des statistiques

### 2.2 Filtrage des tâches

#### 2.2.1 Filtres disponibles
- **Toutes** : Affiche toutes les tâches (actives et terminées)
- **Actives** : Affiche uniquement les tâches non terminées
- **Terminées** : Affiche uniquement les tâches complétées

#### 2.2.2 Critères d'acceptation
- Boutons de filtre visibles et accessibles
- Filtre actif clairement indiqué
- Mise à jour immédiate de la liste lors du changement de filtre
- État vide affiché quand aucun résultat

### 2.3 Statistiques

#### 2.3.1 Métriques affichées
- **Total** : Nombre total de tâches
- **Actives** : Nombre de tâches non terminées
- **Terminées** : Nombre de tâches complétées

#### 2.3.2 Critères d'acceptation
- Statistiques visibles en bas de l'application
- Mise à jour en temps réel
- Affichage clair et lisible

### 2.4 Persistance des données

#### 2.4.1 Stockage local
- **Description** : Les tâches doivent être sauvegardées localement
- **Critères d'acceptation** :
  - Utilisation du localStorage du navigateur
  - Sauvegarde automatique à chaque modification
  - Chargement automatique au démarrage
  - Données persistantes après fermeture du navigateur

## 3. Exigences non fonctionnelles

### 3.1 Performance
- Temps de chargement initial < 2 secondes
- Réactivité des interactions < 100ms
- Animations fluides à 60 FPS

### 3.2 Responsive Design
- **Desktop** (> 768px) : Mise en page complète
- **Tablette** (481px - 768px) : Adaptation des colonnes
- **Mobile** (≤ 480px) : Interface optimisée pour petit écran
- **Très petits écrans** (≤ 360px) : Ajustements supplémentaires

### 3.3 Accessibilité
- Support du mode réduit-motion (prefers-reduced-motion)
- Zones tactiles minimales de 44x44px
- Contraste des couleurs conforme WCAG AA
- Navigation au clavier fonctionnelle

### 3.4 Compatibilité navigateurs
- Chrome/Edge (dernière version)
- Firefox (dernière version)
- Safari (dernière version)
- Navigateurs mobiles modernes

### 3.5 Design
- Interface moderne et élégante
- Animations fluides et professionnelles
- Cohérence visuelle
- Hiérarchie visuelle claire

## 4. Spécifications techniques

### 4.1 Technologies
- **HTML5** : Structure sémantique
- **CSS3** : Styles avec variables CSS, flexbox, grid
- **JavaScript (ES6+)** : Logique de l'application
- **localStorage API** : Persistance des données
- **Google Fonts** : Typographie (Inter)

### 4.2 Architecture

#### 4.2.1 Structure des fichiers
```
todo-app/
├── index.html    # Structure HTML
├── style.css     # Styles CSS
├── script.js     # Logique JavaScript
└── README.md     # Documentation
```

#### 4.2.2 Structure des données
```javascript
{
  id: string,           // Identifiant unique
  text: string,         // Texte de la tâche
  completed: boolean,   // État de complétion
  createdAt: string     // Date de création (ISO)
}
```

#### 4.2.3 Fonctionnalités JavaScript
- Gestion de l'état de l'application
- CRUD des tâches (Create, Read, Update, Delete)
- Filtrage des tâches
- Calcul des statistiques
- Gestion du localStorage
- Gestion de la modale d'édition

### 4.3 Design System

#### 4.3.1 Couleurs
- **Primaire** : #667eea (Bleu-violet)
- **Secondaire** : #764ba2 (Violet)
- **Succès** : #10b981 (Vert)
- **Avertissement** : #f59e0b (Orange)
- **Danger** : #ef4444 (Rouge)

#### 4.3.2 Typographie
- **Police** : Inter (Google Fonts)
- **Tailles** : Échelle responsive (clamp)
- **Poids** : 300, 400, 500, 600, 700

#### 4.3.3 Espacements
- Système d'espacement cohérent (8px base)
- Bordures arrondies (8px - 20px)
- Ombres progressives

## 5. User Stories

### 5.1 En tant qu'utilisateur, je veux...
1. ...ajouter une nouvelle tâche rapidement
2. ...modifier une tâche existante
3. ...supprimer une tâche dont je n'ai plus besoin
4. ...marquer une tâche comme terminée
5. ...filtrer mes tâches par statut
6. ...voir le nombre de tâches totales, actives et terminées
7. ...que mes tâches soient sauvegardées automatiquement
8. ...utiliser l'application sur mon téléphone
9. ...avoir une interface moderne et agréable
10. ...pouvoir utiliser l'application sans connexion internet

## 6. Cas d'usage

### 6.1 Scénario 1 : Ajouter une tâche
1. L'utilisateur ouvre l'application
2. Il saisit "Acheter du lait" dans le champ
3. Il clique sur "Ajouter" ou appuie sur Entrée
4. La tâche "Acheter du lait" apparaît dans la liste
5. Le compteur "Total" s'incrémente

### 6.2 Scénario 2 : Compléter une tâche
1. L'utilisateur voit la tâche "Acheter du lait"
2. Il coche la case à côté
3. La tâche est barrée et devient semi-transparente
4. Le compteur "Actives" diminue
5. Le compteur "Terminées" augmente

### 6.3 Scénario 3 : Modifier une tâche
1. L'utilisateur clique sur "Modifier" à côté d'une tâche
2. Une modale s'ouvre avec le texte actuel
3. Il modifie le texte
4. Il clique sur "Enregistrer"
5. La tâche est mise à jour dans la liste

## 7. Limitations connues

- Données stockées uniquement localement (pas de synchronisation)
- Pas de catégories ou tags
- Pas de dates d'échéance
- Pas de priorités
- Pas de recherche
- Pas de tri avancé
- Limite de 200 caractères par tâche

## 8. Évolutions futures (backlog)

### 8.1 Priorité haute
- Mode sombre manuel
- Recherche de tâches
- Catégories/Tags

### 8.2 Priorité moyenne
- Dates d'échéance
- Priorités (haute, moyenne, basse)
- Tri des tâches

### 8.3 Priorité basse
- Export/Import (JSON)
- Synchronisation cloud
- Notifications
- Rappels
- Partage de tâches

## 9. Critères de succès

### 9.1 Fonctionnels
- ✅ Toutes les fonctionnalités CRUD fonctionnent
- ✅ Filtres opérationnels
- ✅ Statistiques exactes
- ✅ Persistance des données

### 9.2 Non fonctionnels
- ✅ Design moderne et attrayant
- ✅ Responsive sur tous les appareils
- ✅ Performances optimales
- ✅ Accessibilité de base

### 9.3 Expérience utilisateur
- ✅ Interface intuitive
- ✅ Feedback visuel clair
- ✅ Animations fluides
- ✅ Pas de bugs majeurs

## 10. Documentation

- README.md avec instructions d'installation et d'utilisation
- Code commenté pour faciliter la maintenance
- Spécifications techniques documentées

---

**Version** : 1.0  
**Date** : 2024  
**Statut** : ✅ Complet


# TP Notion + Git – Gestion de Projet To-Do List
**ENSA-BM | Pr. BE.ELBAGHAZAOUI – Génie Logiciel**

---

## Structure du projet

```
TP-Notion-Git/
├── index.html          ← Application To-Do List (page principale)
├── css/
│   └── style.css       ← Styles de l'interface
├── js/
│   └── app.js          ← Logique (ajout, suppression, marquage)
├── .gitignore
└── README.md           ← Guide complet du TP
```

---

## Démarrage de l'application

> Ouvre simplement `index.html` dans ton navigateur — aucun serveur requis.

### Fonctionnalités implémentées

| # | Fonctionnalité | Branche Git | Statut |
|---|---|---|---|
| 1 | ➕ Ajouter une tâche | `feature/add-task` | ✅ Terminé |
| 2 | 🗑️ Supprimer une tâche | `feature/delete-task` | ✅ Terminé |
| 3 | ✔️ Marquer comme terminée | `feature/mark-done` | ✅ Terminé |

---

## Étape 1 – Configuration Notion

### Tableau Kanban à créer

Créer une page Notion nommée **"Projet To-Do List"** avec :

**Tableau Kanban :**

| 📋 À faire | 🔄 En cours | ✅ Terminé |
|---|---|---|
| Ajouter une tâche | | |
| Supprimer une tâche | | |
| Marquer une tâche comme terminée | | |

**Section Documentation – Exigences fonctionnelles :**

```
1. Ajouter une tâche
   L'utilisateur saisit un texte et clique sur "Ajouter".
   La tâche apparaît dans la liste. Le champ est réinitialisé.
   Validation : impossible d'ajouter une tâche vide.

2. Supprimer une tâche
   L'utilisateur clique sur le bouton 🗑️ d'une tâche.
   La tâche est retirée définitivement de la liste.

3. Marquer une tâche comme terminée
   L'utilisateur coche la case d'une tâche.
   La tâche est barrée et son statut passe à "done".
   On peut la décocher pour la remettre en cours.
```

**Section Rapport :**
> À remplir pendant le développement (voir Étape 4)

---

## Étape 2 – Initialisation Git

```bash
# Créer le dépôt local
git init
git branch -M main

# Ajouter les fichiers initiaux
git add index.html css/style.css js/app.js .gitignore README.md
git commit -m "Init: structure du projet To-Do List"

# Créer la branche develop
git checkout -b develop
git push -u origin develop

# Retour sur main et pousser
git checkout main
git remote add origin https://github.com/VotreUser/TP-Notion-Git.git
git push -u origin main
```

---

## Étape 3 – Workflow par fonctionnalité

### Fonctionnalité 1 : Ajouter une tâche

**Dans Notion :** Déplacer la carte "Ajouter une tâche" → colonne **En cours**

```bash
git checkout develop
git checkout -b feature/add-task

# → Développer addTask() dans js/app.js

git add js/app.js
git commit -m "Ajout de la fonctionnalité Ajouter une tâche"
git push origin feature/add-task

# Fusionner dans develop
git checkout develop
git merge feature/add-task
git push origin develop
```

**Dans Notion :** Déplacer la carte → colonne **Terminé** ✅

---

### Fonctionnalité 2 : Supprimer une tâche

**Dans Notion :** Déplacer la carte "Supprimer une tâche" → **En cours**

```bash
git checkout develop
git checkout -b feature/delete-task

# → Développer deleteTask() dans js/app.js

git add js/app.js
git commit -m "Ajout de la fonctionnalité Supprimer une tâche"
git push origin feature/delete-task

# Fusionner dans develop
git checkout develop
git merge feature/delete-task
git push origin develop
```

**Dans Notion :** Déplacer la carte → **Terminé** ✅

---

### Fonctionnalité 3 : Marquer comme terminée

**Dans Notion :** Déplacer la carte "Marquer une tâche comme terminée" → **En cours**

```bash
git checkout develop
git checkout -b feature/mark-done

# → Développer toggleTask() dans js/app.js

git add js/app.js
git commit -m "Ajout de la fonctionnalité Marquer une tâche comme terminée"
git push origin feature/mark-done

# Fusionner dans develop
git checkout develop
git merge feature/mark-done
git push origin develop
```

**Dans Notion :** Déplacer la carte → **Terminé** ✅

---

### Fusion finale develop → main

```bash
git checkout main
git merge develop
git push origin main
```

---

## Étape 4 – Documentation des problèmes dans Notion

Modèle à compléter dans la section **"Problèmes rencontrés"** de Notion :

| # | Problème | Solution | Lien commit |
|---|---|---|---|
| 1 | Conflit lors du merge feature/add-task | Résolution manuelle dans VS Code, choix de la version combinée | [lien GitHub] |
| 2 | Tâche vide ajoutable sans saisie | Ajout d'une validation `if (!text)` dans addTask() | [lien GitHub] |
| 3 | Données perdues au rechargement | Utilisation de localStorage pour persister les tâches | [lien GitHub] |

---

## Étape 5 – Réunion récapitulative (modèle Notion)

```
## Réunion récapitulative – [Date]

### ✅ Progrès réalisés
- Mise en place du dépôt Git avec branches main et develop
- Développement des 3 fonctionnalités dans des branches dédiées
- Fusion de toutes les branches dans develop puis main
- Documentation des problèmes dans Notion

### 🔧 Points à améliorer
- Ajouter des dates d'échéance aux tâches
- Implémenter un drag & drop pour réorganiser les tâches
- Ajouter des filtres par catégorie

### 💬 Commentaires de l'équipe
- [Membre 1] : Bonne organisation avec les branches Git
- [Membre 2] : Le tableau Kanban dans Notion a aidé à suivre l'avancement
```

---

## Arbre des branches Git

```
main ──────────────────────────────────────────────► (prod)
  │                                                    ↑
  └──► develop ──────────────────────────────────────► merge
            │
            ├──► feature/add-task ──────► merge develop
            │
            ├──► feature/delete-task ───► merge develop
            │
            └──► feature/mark-done ─────► merge develop
```

---

## Commandes Git – Résumé

```bash
git checkout -b feature/nom-fonctionnalité   # Créer branche
git add .                                     # Indexer
git commit -m "message"                       # Committer
git push origin feature/nom-fonctionnalité   # Pousser
git checkout develop                          # Retour develop
git merge feature/nom-fonctionnalité         # Fusionner
```

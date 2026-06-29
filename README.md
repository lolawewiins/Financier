# FinPilot — Réviser le Bloc 2 « Piloter la stratégie financière »

Site web pédagogique (statique, sans serveur) construit à partir des cours
YNOV M2 Startup. Organisé par compétence **C5 → C9**. Multi-profils :
jusqu'à **5 personnes** peuvent réviser sur le même site, chacune avec son
profil protégé par un code. Tout est stocké **localement** dans le navigateur
(rien n'est envoyé en ligne).

## Contenu
- **Connexion** : page « Qui révise ? » (profils + code).
- **Tableau de bord**, **Carte des compétences**.
- **Comprendre** : 31 notions à 4 niveaux (simple → académique → expert → pro).
- **Quiz**, **Mode certification** (noté /20 par compétence), **Études de cas**.
- **Révision** (flashcards, formules, tableaux), **Simulateurs**, **Assistant cours**.

## Structure
```
.
├── index.html          ← page de connexion (point d'entrée)
└── assets/
    ├── css/style.css
    ├── js/  (profiles.js, app.js, data.js, quizdata.js)
    └── *.html  (dashboard, cours, quiz, examen, cas, carte, revision, simulateurs, assistant)
```

## Tester en local
Ouvre simplement `index.html` dans un navigateur (double-clic).

## Mettre en ligne avec GitHub + Vercel

### 1. Mettre le code sur GitHub
- Crée un dépôt sur https://github.com (ex. `finpilot`).
- Téléverse **le contenu de ce dossier** (le fichier `index.html` doit être à la racine du dépôt, pas dans un sous-dossier).
  - Via le site : bouton **Add file → Upload files**, glisse `index.html`, le dossier `assets/` et ce `README.md`, puis **Commit**.
  - Ou en ligne de commande :
    ```bash
    git init
    git add .
    git commit -m "FinPilot - site de révision"
    git branch -M main
    git remote add origin https://github.com/<ton-pseudo>/finpilot.git
    git push -u origin main
    ```

### 2. Déployer sur Vercel
- Va sur https://vercel.com et connecte-toi avec GitHub.
- **Add New… → Project**, sélectionne le dépôt `finpilot`.
- Framework Preset : **Other** (aucun build nécessaire, c'est un site statique).
- Laisse les champs Build/Output **vides** et clique **Deploy**.
- Au bout d'une minute, Vercel te donne une URL publique (ex. `finpilot.vercel.app`)
  à partager avec les 4 autres.

> Chaque personne crée son propre profil au premier passage. Les profils et la
> progression sont **propres à chaque navigateur/appareil** (stockage local) :
> ils ne sont pas synchronisés entre ordinateurs, et ne sont pas visibles par les autres.

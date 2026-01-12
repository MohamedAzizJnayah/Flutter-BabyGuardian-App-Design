# Architecture — Visualiseur d'Architecture

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Vite](https://img.shields.io/badge/bundler-vite-brightgreen)
![React](https://img.shields.io/badge/framework-React%20%2B%20TypeScript-blue)

## Description

Ce projet fournit une application front-end pour visualiser des architectures logicielles et des diagrammes (séquence, composants, ERD, Docker, etc.). L'interface est construite avec `Vite`, `React` et TypeScript, et utilise TailwindCSS pour le style.

## Principales fonctionnalités

- Visualisation interactive des composants et des couches d'architecture
- Diagrammes : séquence, interaction, ERD, Docker, composants
- Filtres par couche et exportation des diagrammes
- Panneau de métriques et timeline projet

## Technologies

- Node.js (>=18 recommandé)
- Vite
- React + TypeScript
- TailwindCSS

## Installation

1. Clonez le dépôt :

```
git clone <votre-repo-url>
cd arch
```

2. Installez les dépendances :

```
npm install
```

## Exécution en mode développement

```
npm run dev
```

## Construction pour production

```
npm run build
npm run preview
```

## Structure du projet (extrait)

- `src/` — code source
  - `app/` — composants React principaux
    - `components/` — visualisations et UI (ex. DockerDiagram.tsx, ArchitectureDiagram.tsx)
  - `styles/` — fichiers CSS et thème

## Scripts utiles

- `npm run dev` — démarre le serveur de développement
- `npm run build` — crée le build de production
- `npm run preview` — prévisualise le build localement

## Bonnes pratiques de développement

- Respecter les conventions TypeScript et les règles ESLint/Prettier si présentes
- Créer une branche par fonctionnalité : `feature/ma-fonctionnalite`
- Ouvrir des Pull Requests claires, avec description et captures d'écran si nécessaire

## Contribuer

Les contributions sont bienvenues. Ouvrez une issue pour discuter d'une fonctionnalité majeure ou d'un bug, puis soumettez une Pull Request suivant les guidelines du projet.

## Déploiement

Le projet peut être déployé sur n'importe quel hébergeur statique (Netlify, Vercel, GitHub Pages) après `npm run build`.

## Licence

Ce projet est distribué sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## Contacts

Pour toute question, contactez le mainteneur principal du projet.

---

_README généré automatiquement — adaptez les sections (ex. badges, URL du repo, licence) selon vos besoins._

  # BabyGuardian App Development

  This is a code bundle for BabyGuardian App Development. The original project is available at https://www.figma.com/design/ShD5U9LFmCFrIQoexyMxjs/BabyGuardian-App-Development.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
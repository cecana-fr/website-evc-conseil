# Contribuer

## Mise en route

```sh
mise install   # Node, npm, actionlint, zizmor, gitleaks (versions de mise.toml)
npm ci
npm run dev
```

Playwright a besoin de Chromium : `npx playwright install chromium` (une fois).

## Cycle de travail

1. Créer une branche depuis `main` (`feat/…`, `fix/…`, `content/…`, `chore/…`).
2. Faire des commits courts, au message impératif en français (« Ajouter… », « Corriger… »).
3. Lancer `npm run validate` avant de pousser.
4. Ouvrir une pull request vers `main`, décrire le changement et ajouter une entrée à `CHANGELOG.md` s’il est visible.
5. Merger quand la CI est verte et les conversations résolues. Le merge sur `main` déclenche le déploiement.

## Contrôles

La CI (`.github/workflows/ci.yml`) exécute trois jobs, sur chaque pull request et sur `main` :

- **Types, lint, build, HTML, dependencies** : `check`, `lint`, `build`, `test`, `audit`.
- **Playwright and axe** : `test:e2e` sur desktop et mobile. Les appels à OSForms sont interceptés : aucun backend réel n’est contacté.
- **Workflows and secrets** : `actionlint`, `zizmor`, `gitleaks` sur tout l’historique.

Le déploiement (`deploy.yml`) refait les contrôles avant publication. Seul le job de déploiement reçoit `pages: write` et `id-token: write`.

## Dépendances

Dependabot propose chaque semaine une pull request groupée pour les mises à jour mineures et correctives (npm d’une part, GitHub Actions d’autre part), et une pull request par mise à jour majeure. Il attend 7 jours après la publication d’une version. Les actions sont épinglées par SHA, avec la version en commentaire.

## Protection de `main`

Réglages attendus (vérifiés par `npm run check:branch-protection`, avec un compte administrateur) :

- pull request obligatoire avant merge ;
- les trois jobs de CI requis, branche à jour avant merge ;
- conversations résolues avant merge ;
- force push et suppression de `main` interdits.

La protection de branche n’est disponible pour un dépôt privé qu’avec une offre GitHub payante (ou en rendant le dépôt public).

# Dérogations

Écarts assumés par rapport au référentiel CECANA, avec leur justification et les mesures qui compensent. Chaque dérogation est revue à chaque changement de périmètre du site (ajout d’un backend, d’un service tiers, de données utilisateur) et au plus tard une fois par an.

## D1 — Pas de SAST applicatif dédié (CodeQL, Semgrep)

- **Écart** : aucun outil d’analyse statique de sécurité n’est exigé en CI.
- **Justification** : site statique généré au build, sans serveur, sans authentification, sans base de données ni logique métier significative. Le seul code exécuté chez le visiteur est un script d’une trentaine de lignes (menu mobile, envoi du formulaire vers OSForms) qui ne manipule ni HTML dynamique ni donnée sensible.
- **Mesures compensatoires** :
  - ESLint (typescript-eslint, eslint-plugin-astro, jsx-a11y) et `astro check` en mode strict ;
  - `npm audit` (hautes et critiques) et Dependabot avec délai de 7 jours ;
  - `gitleaks` sur tout l’historique ;
  - `actionlint` et `zizmor` sur les workflows, actions épinglées par SHA, permissions minimales par job ;
  - revue humaine de chaque pull request.
- **Fin de la dérogation** : dès qu’une logique côté serveur (fonction, API, SSR) ou un traitement de données utilisateur dans le dépôt apparaît, ajouter CodeQL (JavaScript/TypeScript) en contrôle bloquant.

## D2 — Pas de protection de branche sur `main`

- **Écart** : `main` n’est pas protégée (constaté le 17/12/2026 avec `npm run check:branch-protection` : fonctionnalité indisponible pour un dépôt privé sur l’offre GitHub actuelle de l’organisation).
- **Justification** : contrainte d’offre, pas un choix technique. Les réglages attendus sont décrits dans `CONTRIBUTING.md`.
- **Mesures compensatoires** :
  - le déploiement n’a lieu que depuis la CI, après le job **Quality gate** (types, lint, build, HTML, Playwright, axe, audit, workflows, secrets) : un commit qui échoue aux contrôles n’est jamais publié ;
  - travail uniquement par pull request, merge par une personne habilitée, jamais par un agent (`AGENTS.md`) ;
  - pas de force push sur `main` (règle d’équipe).
- **Fin de la dérogation** : rendre le dépôt public ou passer à une offre GitHub payante, activer les réglages de `CONTRIBUTING.md`, puis vérifier avec `npm run check:branch-protection`.

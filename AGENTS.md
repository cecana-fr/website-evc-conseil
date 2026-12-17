# AGENTS.md

Consignes pour les agents (et les humains) qui modifient ce dépôt : site vitrine d’EVC Conseil, une marque de CECANA, en Astro statique publié sur GitHub Pages.

## Profil L1

Ce dépôt relève du profil **L1** : site statique, sans backend, sans données personnelles stockées dans le dépôt, sans secret. Le seul flux de données est le formulaire de contact, envoyé directement du navigateur à OSForms.

Un agent peut, sur une branche dédiée :

- modifier le code, les contenus et les tests ;
- ouvrir une pull request et corriger la CI.

Un agent ne doit pas :

- merger, pousser sur `main` ou réécrire son historique ;
- modifier les réglages du dépôt, les environnements, les secrets ou GitHub Pages ;
- désactiver, ignorer ou affaiblir un contrôle pour obtenir une CI verte ;
- ajouter un service tiers, un script externe ou un traceur sans validation humaine ;
- publier un contenu (texte, image, police) dont les droits ne sont pas établis (voir `PROPRIETE-INTELLECTUELLE.md`).

## Commandes de validation

Toute pull request doit passer, en local comme en CI :

```sh
npm ci
npm run validate   # check, lint, build, test, test:e2e
npm run audit      # vulnérabilités hautes et critiques
```

| Commande                                         | Contrôle                                                                                                                   |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                  | Types (`astro check`, preset TypeScript strict)                                                                            |
| `npm run lint`                                   | ESLint (astro, typescript-eslint, jsx-a11y) et Prettier                                                                    |
| `npm run build`                                  | Génération de `dist/`                                                                                                      |
| `npm test`                                       | Liens, ressources, ancres, sitemap, anciennes URL, validité HTML (`html-validate`)                                         |
| `npm run test:e2e`                               | Playwright et axe-core : navigation, articles, ancres, formulaire, accessibilité WCAG 2.2 AA (axe, clavier, focus, reflow) |
| `actionlint`, `zizmor .github`, `gitleaks git .` | Workflows et absence de secrets (outils installés par `mise install`)                                                      |

`npm run format` corrige la mise en forme.

## Conventions Astro

- Laisser Astro faire : `astro:assets` pour toutes les images (fichiers dans `src/assets/images/`, jamais dans `public/`), collections de contenu validées par `src/content.config.ts`, API `fonts` pour les polices, `@astrojs/sitemap` pour le sitemap, `redirects` pour les anciennes URL.
- Pas de framework UI, pas de directive `client:*`, pas de SSR, pas de Tailwind, pas de CMS. Les scripts sont des `<script>` TypeScript dans les composants.
- Styles : variables, typographie et éléments partagés dans `src/styles/site.css` ; le reste dans le `<style>` du composant ou de la page. Contenu Markdown stylé via `:global()` depuis `src/pages/[slug].astro`.
- Articles en Markdown natif (voir `README.md`). Seuls les tableaux restent en HTML.
- Données partagées (e-mail, LinkedIn, navigation, OSForms) dans `src/content/site.ts`.
- Ne jamais renommer un article ni supprimer une ancre listée dans `tests/legacy-urls.json` : ce sont des URL publiques.
- Accessibilité : objectif **WCAG 2.2 AA**. axe ne doit remonter aucune violation (règles 2.0, 2.1 et 2.2 A/AA) ; les tests clavier, focus et reflow à 320 px doivent passer ; les vérifications manuelles de `CONTRIBUTING.md` sont faites pour tout changement d’interface.

## Commits et pull requests

Messages au format Conventional Commits, en français (voir `CONTRIBUTING.md`). Mettre à jour `CHANGELOG.md` pour tout changement visible. Les dérogations aux exigences de la plateforme sont listées dans `DEROGATIONS.md`.

# Contribuer

## Mise en route

```sh
mise install   # Node, npm, actionlint, zizmor, gitleaks (versions de mise.toml)
npm ci
npm run dev
```

Playwright a besoin de Chromium : `npx playwright install chromium` (une fois).

## Cycle de travail

1. Créer une branche depuis `main` (`feat/…`, `fix/…`, `docs/…`, `chore/…`).
2. Faire des commits courts au format [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/), description en français à l’impératif (voir ci-dessous).
3. Lancer `npm run validate` avant de pousser.
4. Ouvrir une pull request vers `main`, titrée au même format, décrire le changement et ajouter une entrée à `CHANGELOG.md` s’il est visible.
5. Merger (squash) quand le job **Quality gate** est vert et les conversations résolues. Le merge sur `main` déclenche le déploiement.

## Messages de commit

```
<type>(<portée>): <description à l’impératif>
```

- Types : `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. `content` n’est pas un type : un nouvel article est un `feat(articles)`, une correction de texte un `fix(articles)`.
- Portées courantes : `accueil`, `services`, `contact`, `ressources`, `articles`, `seo`, `a11y`, `ci`, `deps`.
- Changement incompatible : `!` après la portée et un pied `BREAKING CHANGE:`.

```
feat(contact): ajouter le formulaire OSForms
fix(seo): préserver les anciennes URL
chore(ci): consolider les quality gates
```

## Contrôles

Un seul workflow, `.github/workflows/ci.yml`, sur chaque pull request et sur `main` :

- **Types, lint, build, HTML, dependencies** : `check`, `lint`, `build`, `test`, `audit`. Sur `main`, c’est ce build qui est publié.
- **Playwright and axe** : `test:e2e` sur desktop et mobile. Les appels à OSForms sont interceptés : aucun backend réel n’est contacté.
- **Workflows and secrets** : `actionlint`, `zizmor`, `gitleaks` sur tout l’historique.
- **Quality gate** : réussit seulement si les trois jobs précédents ont réussi. C’est le contrôle à exiger sur `main`.
- **Deploy to GitHub Pages** : sur `main` uniquement, après le Quality gate. Seul ce job reçoit `pages: write` et `id-token: write`.

## Vérifications manuelles d’accessibilité (WCAG 2.2 AA)

Les tests automatisés couvrent axe, le parcours clavier, la visibilité du focus et le reflow à 320 px. Pour tout changement d’interface, vérifier aussi à la main :

- **Clavier** : ordre de tabulation logique, aucun piège, menu mobile et formulaire utilisables sans souris.
- **Focus** : indicateur bien visible sur chaque fond (vert, sauge, blanc, image), jamais masqué.
- **Responsive** : 320 px, 768 px et 1280 px de large, puis zoom à 200 % et 400 % sans perte de contenu ; orientation portrait et paysage.
- **Espacement du texte** (1.4.12) : appliquer l’espacement augmenté (interligne 1,5, paragraphes 2×, lettres 0,12 em, mots 0,16 em) sans texte coupé.
- **Lecteur d’écran** : titres, landmarks, textes alternatifs et messages du formulaire (VoiceOver ou NVDA).
- **Cibles** (2.5.8) : au moins 24 × 24 px pour les liens et boutons isolés.

## Dépendances

Dependabot propose chaque semaine une pull request groupée pour les mises à jour mineures et correctives (npm d’une part, GitHub Actions d’autre part), et une pull request par mise à jour majeure. Il attend 7 jours après la publication d’une version. Les actions sont épinglées par SHA, avec la version en commentaire.

## Protection de `main`

Réglages attendus (vérifiés par `npm run check:branch-protection`, avec un compte administrateur) :

- pull request obligatoire avant merge ;
- contrôle **Quality gate** requis, branche à jour avant merge ;
- conversations résolues avant merge ;
- force push et suppression de `main` interdits.

La protection de branche n’est disponible pour un dépôt privé qu’avec une offre GitHub payante (ou en rendant le dépôt public). Tant qu’elle manque, voir `DEROGATIONS.md`.

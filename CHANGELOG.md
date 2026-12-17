# Changelog

Les changements visibles du site sont consignés ici. Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [Non publié]

### Ajouté

- Reconstruction du site evc-conseil.fr en Astro : accueil, services, contact, ressources et les 5 articles, aux mêmes URL.
- Pages mentions légales, confidentialité, confirmation de contact et 404.
- Formulaire de contact OSForms avec honeypot, envoi avec ou sans JavaScript.
- Redirections des anciennes pages `/en/*` et `/accueil-copy`.
- Sitemap, `robots.txt`, balises Open Graph.
- Contrôles : types, ESLint, Prettier, html-validate, liens et anciennes URL, Playwright, axe-core (WCAG 2.2 AA), clavier, focus et reflow, audit npm, actionlint, zizmor, gitleaks ; déploiement conditionné au Quality gate.
- Documentation : `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `PROPRIETE-INTELLECTUELLE.md`, `DEROGATIONS.md`.
- Formulaire de contact branché sur l’endpoint OSForms d’EVC Conseil.

### Modifié par rapport à l’ancien site

- Tableaux des articles en HTML au lieu de captures d’écran.
- Contrastes corrigés pour atteindre le niveau WCAG AA.
- Schéma du process (services) sans débordement horizontal sur petit écran.
- Images responsives, textes alternatifs sur les images des articles.
- Galeries de l’article « matériel » remises dans l’ordre de leurs légendes.

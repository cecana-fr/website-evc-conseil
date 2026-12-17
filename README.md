# website-evc-conseil

Site web d’EVC Conseil (https://evc-conseil.fr), construit avec Astro et déployé sur GitHub Pages.

## Développement

```sh
mise install        # Node et npm aux versions de mise.toml
npm ci
npm run dev         # serveur local
npm run check       # astro check (types, composants)
npm run build       # génère dist/
npm test            # vérifie dist/ : liens, ressources, ancres, sitemap, anciennes URL
```

La CI (`.github/workflows/ci.yml`) exécute `check`, `build` et `test` sur chaque pull request, y compris celles de Dependabot. Le déploiement (`deploy.yml`) refait les mêmes contrôles avant de publier `main`.

## Contenu

- Pages : `src/pages/`. Données partagées (e-mail, LinkedIn, OSForms, navigation) : `src/content/site.ts`.
- Articles : `src/content/articles/*.md`. Le nom du fichier est l’URL de l’article, à ne pas renommer (référencement).
- Images optimisées par Astro : `src/assets/images/`. Images des articles servies telles quelles : `public/images/`.

## Anciennes URL

`tests/legacy-urls.json` recense les URL de l’ancien site Hostinger, avec leurs ancres. `npm test` vérifie que chacune répond avec et sans slash final, soit par une page, soit par une redirection. Les pages non reprises (`/en/*`, `/accueil-copy`) redirigent vers leur équivalent français (`redirects` dans `astro.config.mjs`). Les URL inconnues tombent sur `404.html`.

## Formulaire de contact (OSForms)

Le formulaire poste vers l’endpoint défini dans `src/content/site.ts`. Avec JavaScript, l’envoi se fait en `fetch` avec `Accept: application/json` et le message de confirmation s’affiche sur la page. Sans JavaScript, c’est un POST HTML classique et OSForms redirige vers l’URL de redirection du formulaire.

Réglages à faire dans le tableau de bord OSForms avant la mise en ligne :

| Réglage | Valeur |
|---|---|
| Endpoint | remplacer `EVC_CONSEIL_FORM_ID` dans `src/content/site.ts` |
| Redirect URL | `https://evc-conseil.fr/contact/merci/` |
| Allowed origins | `https://evc-conseil.fr` |
| Honeypot field | `_gotcha` (doit correspondre à `osforms.honeypot`) |
| Rate limit | limite par IP, par exemple 5 envois par heure |
| Notifications | clé Resend et adresse de réception `contact@evc-conseil.fr` |

Recette après réglage :

1. Envoyer une demande depuis `https://evc-conseil.fr/contact/` et vérifier qu’elle apparaît dans OSForms et que l’e-mail de notification arrive.
2. Recommencer avec JavaScript désactivé : la page `/contact/merci/` doit s’afficher.
3. Remplir le champ `_gotcha` (outils de développement) : la demande ne doit pas être enregistrée.
4. Envoyer plusieurs demandes à la suite : au-delà de la limite, le message « Trop de demandes » s’affiche.

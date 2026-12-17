# website-evc-conseil

Site web d’EVC Conseil (https://evc-conseil.fr), construit avec Astro et déployé sur GitHub Pages.

## Développement

```sh
mise install        # Node, npm et outils de contrôle aux versions de mise.toml
npm ci
npm run dev         # serveur local
npm run validate    # check, lint, build, test, test:e2e
```

Le détail des contrôles, de la CI et du cycle de contribution est dans [`CONTRIBUTING.md`](CONTRIBUTING.md) ; les consignes pour les agents dans [`AGENTS.md`](AGENTS.md). Voir aussi [`SECURITY.md`](SECURITY.md), [`PROPRIETE-INTELLECTUELLE.md`](PROPRIETE-INTELLECTUELLE.md) et [`CHANGELOG.md`](CHANGELOG.md).

## Contenu

- Pages : `src/pages/`. Données partagées (e-mail, LinkedIn, OSForms, navigation) : `src/content/site.ts`.
- Articles : `src/content/articles/*.md`, en Markdown. Le nom du fichier est l’URL de l’article, à ne pas renommer (référencement). Le front matter est validé par `src/content.config.ts` : `cover` (image dans `src/assets/images/`) et `coverAlt`. Les ancres de l’ancien site (`r-1`, `r-1-1`…) sont des `<span id>` placés au début du titre ou du paragraphe visé ; `npm test` vérifie le texte sur lequel chacune tombe.
  - Sous-titre `##`, sous-partie `###`, encadré vert `>`, légende `_**texte**_`.
  - Image : `![texte alternatif](../../assets/images/articles/fichier.webp)`. Plusieurs images dans le même paragraphe (une par ligne) forment une galerie sur une ligne, légendée par le paragraphe suivant.
  - Seuls les tableaux restent en HTML (légende accessible, cellules fusionnées, mise en évidence `class="hl"`).
- Images : toutes dans `src/assets/images/`, optimisées par Astro (`srcset`, empreinte dans le nom, erreur de build si une image manque). `public/` ne contient que `favicon.svg` et `robots.txt`.
- Polices : déclarées dans `astro.config.mjs` (API `fonts`, fournisseur local), préchargées par `<Font />` dans `SiteLayout.astro`, utilisées via `var(--font-body)` et `var(--font-display)`. Les fichiers sont statiques : Avenir Next LT Pro Regular (400) et BiomeW SemiBold Italic (600) ; le gras d’Avenir est synthétisé par le navigateur.
- Styles : `src/styles/site.css` pour les variables, la typographie, les boutons et les sections des pages d’accueil et de services ; les styles propres à un composant ou à une page sont dans son bloc `<style>`.
- Sitemap : généré par `@astrojs/sitemap` (`/sitemap-index.xml`), hors `/contact/merci/` et 404 ; `/sitemap.xml`, adresse de l’ancien site, en est une copie.

## Anciennes URL

`tests/legacy-urls.json` recense les URL de l’ancien site Hostinger, avec leurs ancres. `npm test` vérifie que chacune répond avec et sans slash final, soit par une page, soit par une redirection. Les pages non reprises (`/en/*`, `/accueil-copy`) redirigent vers leur équivalent français (`redirects` dans `astro.config.mjs`). Les URL inconnues tombent sur `404.html`.

## Formulaire de contact (OSForms)

Le formulaire poste vers l’endpoint défini dans `src/content/site.ts`. Avec JavaScript, l’envoi se fait en `fetch` avec `Accept: application/json` et le message de confirmation s’affiche sur la page. Sans JavaScript, c’est un POST HTML classique et OSForms redirige vers l’URL de redirection du formulaire.

Réglages à faire dans le tableau de bord OSForms avant la mise en ligne :

| Réglage         | Valeur                                                              |
| --------------- | ------------------------------------------------------------------- |
| Endpoint        | `https://osforms.com/api/v1/f/nbVrRio7XBu1` (`src/content/site.ts`) |
| Redirect URL    | `https://evc-conseil.fr/contact/merci/`                             |
| Allowed origins | `https://evc-conseil.fr`                                            |
| Honeypot field  | `_gotcha` (doit correspondre à `osforms.honeypot`)                  |
| Rate limit      | limite par IP, par exemple 5 envois par heure                       |
| Notifications   | clé Resend et adresse de réception `contact@evc-conseil.fr`         |

Recette après réglage :

1. Envoyer une demande depuis `https://evc-conseil.fr/contact/` et vérifier qu’elle apparaît dans OSForms et que l’e-mail de notification arrive.
2. Recommencer avec JavaScript désactivé : la page `/contact/merci/` doit s’afficher.
3. Remplir le champ `_gotcha` (outils de développement) : la demande ne doit pas être enregistrée.
4. Envoyer plusieurs demandes à la suite : au-delà de la limite, le message « Trop de demandes » s’affiche.

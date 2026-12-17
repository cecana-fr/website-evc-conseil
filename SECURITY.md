# Sécurité

## Signaler une vulnérabilité

Écrire à **contact@evc-conseil.fr** avec « Sécurité » dans l’objet, sans ouvrir d’issue publique. Nous accusons réception au plus vite.

Merci d’indiquer la page ou le fichier concerné, les étapes pour reproduire et l’impact estimé.

## Périmètre

Le site est statique (GitHub Pages) : pas de serveur applicatif, pas de base de données, pas de compte utilisateur. Sont dans le périmètre :

- le code de ce dépôt et le site publié sur evc-conseil.fr ;
- le formulaire de contact, envoyé à OSForms (le service OSForms lui-même relève de son éditeur) ;
- la chaîne de publication : workflows GitHub Actions et dépendances npm.

## Mesures en place

- Aucun secret dans le dépôt ; `gitleaks` vérifie tout l’historique en CI.
- Actions GitHub épinglées par SHA, permissions minimales par job, workflows audités par `actionlint` et `zizmor`.
- `npm audit` bloque les vulnérabilités hautes et critiques ; Dependabot propose les mises à jour avec un délai de 7 jours.
- Formulaire : honeypot, limitation de débit et origines autorisées configurées côté OSForms.
- Déploiement uniquement depuis la CI, après le Quality gate.
- Aucun script tiers ni traceur sur le site.

Les contrôles volontairement absents (SAST applicatif, protection de branche) sont justifiés dans `DEROGATIONS.md`.

---
title: 'Quelle puissance de bornes de charge AC choisir pour une Infrastructure de Recharge pro ?'
description: "Alors que les véhicules disposent de puissance de charge de 7, 11 ou 22kW, et que les bornes existent en 7, 11 et 22kW, que choisir et pourquoi ?\nOn vous aide à comprendre pour faire un choix éclairé."
pubDate: 2026-11-23
author: Franck MARTIN
cover: ../../assets/images/aide-installation-entreprise-bq9fl82i.webp
coverAlt: 'Bornes de recharge AC alignées sur un parking d’entreprise'
---

<span id="r-5"></span>Trois thématiques sont à distinguer :

1\. La puissance réelle à l’usage, et donc la vitesse de charge

2\. Le dimensionnement de l’infrastructure électrique

3\. Le coût de l’IRVE

IRVE : Infrastructure de Recharge pour Véhicules Electriques

## 1. La puissance réelle à l’usage, et la vitesse de charge

### a. Rapport entre puissance de charge et vitesse de charge

Par analogie du remplissage d’une baignoire, la puissance de charge d’un véhicule correspond au débit du robinet de la baignoire. Plus le débit est important, plus la baignoire se remplira vite. La puissance est donnée en kW (KiloWatt)

Il y a un second facteur à considérer pour savoir quand votre baignoire sera pleine : sa taille, ou son volume. Il en est de même pour les batteries, où on parle de leur capacité, donnée en kWh (pour KiloWatt Heures).

Ainsi, pour savoir quand votre batterie sera totalement chargée, il faut regarder la puissance de charge du couple « véhicule + borne » et la capacité de la batterie. Exemple avec une puissance de charge de 11kW et une batterie de 55kWh :

Temps de recharge complète (0 à 100%) = 55 / 11 = 5 heures

Pour une batterie plus petite, le temps de charge complète à puissance équivalente aurait été plus courte.

La batterie des véhicules électriques étant rarement à 0%, les rouleurs électriques finissent en général par utiliser un autre indicateur lorsqu’ils se rechargent : le nombre de km récupérés par heure de charge.

Exemple avec un véhicule consommant 18kWh/100km en usage mixte récupèrera en 1 heure de charge à 11kW :

Distance récupérée = 100 x 11 / 18 = 61 km/heure

### b. Puissance de charge en fonction du couple véhicule – borne

Dans le domaine des bornes de charge AC, il existe 3 niveaux de puissance :

- Les bornes 7,4kW
- Les bornes 11kW
- Les bornes 22kW

Une borne 7,4kW distribue 32A sur 1 phase => 32A x 230V x1 = 7,4kW

Une borne 11kW distribue 16A par phase sur 3 phases => 16A x 230V x3 = 11kW

Une borne 22kW distribue 32A par phase sur 3 phases => 32A x 230V x3 = 22kW

Du côté des véhicules, les « chargeurs embarqués » réalisant la conversion de puissance AC => DC (car la batterie ne stocke l’énergie qu’en DC) existent également en 3 niveaux de puissance :

- 7,4kW
- 11kW
- 22kW

Il existe à la marge quelques chargeurs embarqués aux puissances différentes (en général situé entre 3 et 6kW). Ils sont moins fréquents que les 3 autres, mais présentent néanmoins une part de marché qu’on ne peut ignorer.

La règle de base est de considérer que la puissance de charge correspond au minimum du coupe « borne + chargeur embarqué ». Exemple : avec un véhicule au chargeur embarqué de 7,4kW branché sur une borne 22kW, la puissance de charge sera de 7,4kW.

Attention on parle ici en réalité de puissance de charge maximum admissible : en effet sous certaines conditions indépendantes de la borne et du chargeur embarqué, la puissance réelle peut être inférieure. Les deux conditions les plus fréquentes à cette limitation conjoncturelle sont :

- La température de la batterie trop basse
- Le % de charge de la batterie très proche de 0 ou de 100%

En complément de la règle de base énoncée ci-dessus, une complexité s’ajoute dans certains cas : un chargeur embarqué 11kW peut « prendre » 16A par phase, donc face à une borne 7,4kW il ne pourra prendre en principe que 16A sur 1 phase, soit une charge à 3,7kW. Pour autant, certains chargeurs embarqués 11kW modernes savent prendre 32A sur 1 phase en répartissant le courant sur leurs 3 phases internes, ce qui permet d’exploiter pleinement les 7,4kW de la borne. Voir \* dans le tableau ci-après.

Ainsi, en tenant compte des exceptions / subtilités techniques énoncés, le tableau ci-après présente la table de correspondance des puissances de charge réelles admissibles en fonction des spécifications techniques de la borne et du chargeur embarqué :

(les puissances de charge admissibles sont indiquées en bleu)

<section class="table-wrap" tabindex="0" aria-label="Tableau : Puissance de charge réelle selon la borne et le chargeur embarqué">
<table>
<caption class="visually-hidden">Puissance de charge réelle selon la borne et le chargeur embarqué</caption>
<thead>
<tr><th rowspan="2" scope="col">Puissance de la borne</th><th rowspan="2" scope="col">Type d’installation électrique</th><th colspan="3" scope="colgroup">Puissance du chargeur embarqué dans le véhicule</th></tr>
<tr><th scope="col">7,4kW</th><th scope="col">11kW</th><th scope="col">22kW</th></tr>
</thead>
<tbody>
<tr><th scope="row">7,4kW (32A sur 1 phase)</th><td>Monophasé (possible en triphasé)</td><td class="hl">7,4kW</td><td class="hl">7,4kW (*)</td><td class="hl">7,4kW</td></tr>
<tr><th scope="row">11kW (16A sur 3 phases)</th><td>Triphasé</td><td class="hl">3,6kW</td><td class="hl">11kW</td><td class="hl">11kW</td></tr>
<tr><th scope="row">22kW (32A sur 3 phases)</th><td>Triphasé</td><td class="hl">7,4kW</td><td class="hl">11kW</td><td class="hl">22kW</td></tr>
</tbody>
</table>
</section>

\* : à condition que le chargeur embarqué dispose de la compatibilité de recharge monophasée à 32A

### c. Répartition du parc de véhicules en 7,4 / 11 / 22kW

Les choix des constructeurs de véhicules électriques ont varié dans le temps concernant la puissance des chargeurs embarqués qu’ils intégraient dans leurs modèles de véhicules. Les chiffres du parc roulant sont ainsi assez différents des chiffres des modèles que vous pouvez trouver sur le marché aujourd’hui en 2026. Le tableau suivant en dresse la situation :

<section class="table-wrap" tabindex="0" aria-label="Tableau : Répartition du parc par puissance de chargeur embarqué en 2026">
<table>
<caption class="visually-hidden">Répartition du parc par puissance de chargeur embarqué en 2026</caption>
<thead>
<tr><th scope="col">Puissance du chargeur embarqué</th><th scope="col">Part du parc roulant en 2026</th><th scope="col">Part des modèles neufs disponibles à l’achat, pondérés aux volumes de vente en 2026</th></tr>
</thead>
<tbody>
<tr><th scope="row">&lt; 7,4kW</th><td>7%</td><td>8%</td></tr>
<tr><th scope="row">7,4kW</th><td>25%</td><td>19%</td></tr>
<tr><th scope="row">11kW</th><td>51%</td><td>66%</td></tr>
<tr><th scope="row">22kW</th><td>17%</td><td>7%</td></tr>
</tbody>
</table>
</section>

### d. Quel est le meilleur choix finalement ?

Pour le cas des entreprises qui déploient une IRVE composée de plusieurs points de charge, pour adresser des véhicules aux caractéristiques techniques variées :

- Bien que le parc soit majoritairement constitué de véhicules avec chargeur embarqué de 11kW, le choix de bornes 11kW n’est pas à privilégier : il présente l’inconvénient majeur de limiter la puissance de charge des véhicules 7,4kW à 3,6kW ce qui est vraiment lent. Or la part du parc actuel de ces véhicules en 7,4kW quand même 25%, voire 32% si on y ajoute les modèles &lt; 7,4kW.
- Opter pour des bornes 7,4kW n’est pas non plus très judicieux : il freine la recharge de 68% du parc actuel.
- Dans la mesure du possible, opter pour du 22kW reste le choix le plus judicieux. On verra dans les autres chapitres que le surcoût au global d’une IRVE est finalement assez modéré, ou en tous cas absorbable dans une stratégie long terme.

Pour le cas des particuliers, le choix est très lié à l’acceptation de basculer l’installation électrique de la maison en triphasé. En effet les bornes 11 et 22kW nécessitent une installation électrique triphasée, ce qui est rarement le cas nativement en France. Le passage d’une installation monophasée à triphasée n’est pas une opération complexe pour la plupart des électriciens. Cependant cela génère un surcout significatif à l’échelle d’une IRVE composée d’une seule borne. La question se pose donc ainsi :

- Souhaitez-vous réaliser l’installation de la borne « une bonne fois pour toute » (quel que soit le véhicule que vous aurez demain) et êtes-vous prêts à supporter le surcoût initial du passage en triphasé ? (va générer +25% à +100% de surcoût par rapport à un projet monophasé)
- Ou préférez vous opter pour une installation a minima à court terme ?

## 2. Dimensionnement de l'infrastructure électrique

Dans le contexte entreprise, les infrastructures de recharge sont souvent composées de plusieurs points de charge. Un point de charge adresse une place de parking. Il existe majoritairement des bornes 1 point de charge (en face au milieu de la place de parking), et des bornes 2 points de charge (située entre les 2 places de parking).

Il est donc préférable de parler en « nombre de points de charge » plutôt qu’en nombre de bornes pour parler du dimensionnement.

Techniquement, l’infrastructure électrique est la partie qui se situe entre le compteur d’énergie du site et les bornes. L’infrastructure électrique englobe communément :

- Le compteur d’énergie du site (en général un compteur Linky)
  - On y associe souvent le dimensionnement en amont du Linky, opéré par Enedis mais dont vous pouvez potentiellement amener à contribuer économiquement si votre infrastructure de recharge nécessite un « renforcement » de la ligne en amont du Linky
- Le TGBT : tableau électrique basse tension
- Le câblage entre le TGBT et les bornes
- L’abonnement énergétique

Dans la plupart des cas, l’installation d’une IRVE se fait sur un site existant : des bâtiments existent, ils disposent déjà de leur infrastructure électrique et de leur abonnement énergétique adaptés aux usages du bâtiment. L’ordre de grandeur pour l’abonnement d’un bâtiment se situe entre 36kW et 250kW\*.

(les énergéticiens parlent normalement en kVA et pas en kW. Bien que ces 2 notions soient différentes pour les experts du transport d’électricité, l’usage du kW conviendra très bien ici)

Pour une IRVE de 4 points de charge AC de 22kW, la puissance théorique nécessaire est de 88kW.

Ajouter 88kW de consommation dans un site dimensionné pour 250kW nécessite certaines précautions. S’il s’agit d’un site de 36kW on parle plus de refonte du dimensionnement.

Il faut enfin savoir qu’il existe une proportionnalité entre la puissance de l’abonnement énergétique et le coût de celui-ci, il faut donc toujours chercher une certaine optimisation raisonnable de la puissance souscrite dans l’abonnement.

Une étude affinée des usages du bâtiment, et des besoins précis en puissance de recharge permet de trouver un point d’équilibre théorique raisonnable.

Par exemple, si sur une station il n’est pas strictement vital de charger à 22kW sur les 4 points de charge AC en même temps, il faut décider d’une puissance raisonnable à partager. Considérer une puissance réservée à la recharge égale à 50% de la somme des puissances maximales de chaque point de charge est souvent un bon point de départ (signifie un « foisonnement » de 50%). On peut travailler à 25%, à 75%, peu importe, il faut que l’usage y soit adapté.

Sur cet exemple, on pourrait considérer qu’un site aujourd’hui raccordé en 36kW sans IRVE, pourrait raisonnablement accueillir 4 points de charge AC 22kW avec un abonnement situé entre 72 et 96kW.

A partir du moment où un foisonnement est réalisé sur le site, il devient nécessaire d’intégrer une solution de Gestion d’Energie en même temps que les bornes. Cette solution permet dynamiquement de réduire les puissances de charge instantanément sur toute ou partie des bornes de charge afin que la consommation électrique du site reste sous le seuil de l’abonnement. Un dépassement peut occasionner des pénalités financières ou la disjonction du site.

L’ajout d’un Gestionnaire d’Energie électrique est commun dans une IRVE mais nécessite l’intervention d’un électricien connaisseur de ce type de système. De plus cela génère un surcoût pas négligeable sur une petite installation de 2 ou 4 points de charge. Le cout de la fonction devient négligeable pour 10 points de charge ou plus.

Dans le cas de l’exemple cité avec 4 points de charge AC 22kW et un abonnement initial à 36kW, le surcoût d’abonnement énergétique est d’environ 800€/an dans le cas sans foisonnement et sans gestion d’énergie par rapport au cas où un gestionnaire d’énergie est ajouté permettant de baisser la puissance souscrite d’environ 40kW.

## 3. Coût de l'IRVE

Dans le contexte d’une installation électrique nativement en triphasé, une IRVE 4x 22kW coûtera environ 40% plus chère qu’une IRVE 4x 7kW :

- 10 000 €HT en 7kW sur un cas médian
- 14 000 €HT en 22kW sur un cas médian

Indépendamment de cet écart, un gestionnaire d’énergie simple dédié aux bornes AC va coûter autour de 3500 €HT prix installé / configuré. Ce coût est à mettre en regard des 800€ / an de surcoût d’abonnement énergétique pour absence de foisonnement (voir §2)

Les prix annoncés sont issus d’expériences réelles, et correspondent à un projet complet avec une complexité de déploiement raisonnable et du matériel pro aux normes. Un prix moins cher ne signifiera pas que la prestation est de mauvaise qualité. Un prix plus cher ne signifiera pas que l’installateur marge exagérément.

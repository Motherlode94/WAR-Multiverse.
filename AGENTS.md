# Règles du dépôt — WAR Multiverse

## Ce dépôt

Les campagnes crossover originales de l'écosystème WarLike : la narration (`docs/`) et les données de campagne (`campaigns/*.json`). Ce n'est pas un moteur ; les transitions techniques relèvent de WAR Multi-Dimension Framework. Première campagne : *La Fracture* (titre de travail), au statut de proposition.

## Avant de proposer un changement

```sh
npm test
```

La CI valide la structure narrative, pas la jouabilité.

## Interdit ici

- Présenter une proposition éditoriale comme validée ou canonique. Seule la directive validée par le propriétaire l'est : Iron Defiance chapitres 1 à 3, puis catastrophe et téléportation dans Slime Adventure. Titres, dimensions, progression et règles de transfert restent des propositions.
- Présenter une scène, un événement ou un asset du manifeste comme existant dans Engine : ce sont des identifiants logiques (WL-HONEST-001).
- Transférer l'inventaire d'un univers à l'autre : l'identité du protagoniste persiste, les inventaires restent isolés ; le test le vérifie.
- Traiter l'attaque nucléaire autrement que comme un événement fictionnel et narratif, centré sur le personnage.
- Dupliquer ici un asset, du code de jeu, ou inventer une API du framework qui n'existe pas encore.
- Modifier depuis ce dépôt les dépôts des jeux (Iron Defiance, Slime Adventure) : les univers restent indépendants.

## Autorisations

- Travail sur branche dédiée ; cinq pull requests ouvertes au plus (WL-PR-005).
- Ouvrir une PR, fusionner, modifier `main`, déployer ou toucher à Cloudflare : autorisation explicite du propriétaire (WL-PR-006).

## Règles communes

Ce dépôt suit la bible de production WarLike (dépôt `WarLike-Bible-`). Quand les capacités changent, le README et la version changent dans la même PR (WL-WORK-004).

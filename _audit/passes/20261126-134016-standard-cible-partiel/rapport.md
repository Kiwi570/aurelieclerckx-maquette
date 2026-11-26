# Rapport d’audit

Projet : `aurelieclerckx-maquette` · 26/11/2026 14:42:43 · 2 min · 2 page(s) · audit standard ciblé sur /,/infos-pratiques (étapes : fichiers, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-134016-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (10), liens vers la page en cours (2), changements de hauteur (2)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-125156-standard | standard | toutes | toutes | 7 | 11 | 1 | échecs |
| 20261126-130723-standard-cible-partiel | standard | /,/accompagnements | fichiers, mesures, parcours | 0 | 4 | 0 | complet |
| 20261126-131053-complet-partiel | complet | toutes | fichiers, mesures, ecran | 0 | 6 | 0 | complet |
| 20261126-131834-standard | standard | toutes | toutes | 1 | 8 | 1 | échecs |
| **20261126-134016-standard-cible-partiel** (celle-ci) | standard | /,/infos-pratiques | fichiers, parcours | 1 | 2 | 0 | échecs |

## Échecs

### positions non recalculées après un changement de hauteur (1)

- **positions non recalculées après un changement de hauteur** — `/infos-pratiques` — Les séances sont-elles remboursées ? — décalage de 28 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (38.6 %), voir comparaisons/rechargement-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 20 min de travail pour 170 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /infos-pratiques.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/infos-pratiques --seulement=fichiers,parcours
```

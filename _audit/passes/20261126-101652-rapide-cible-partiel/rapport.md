# Rapport d’audit

Projet : `aurelieclerckx-maquette` · 26/11/2026 11:17:27 · 1 min · 4 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/accompagnements,/contact,/infos-pratiques (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-101652-rapide-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (24)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-100247-rapide-cible | rapide | /,/accompagnements,/infos-pratiques,/contact | toutes | 16 | 25 | 1 | échecs |
| **20261126-101652-rapide-cible-partiel** (celle-ci) | rapide | /,/accompagnements,/contact,/infos-pratiques | fichiers, mesures | 1 | 6 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/infos-pratiques` — div.conteneur.ouv-prix-grille > div.ouv-prix-texte > p.ouv-actions:nth-of-type(3) > a.bouton « Prendre rendez-vous (s’ouvre dans un nouvel onglet » _(844×390 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/` — section#reconnaitre « Vous vous reconnaissez ? Si l’une de ces phrases v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#question « Une question avant de réserver ? Laissez un messag » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#tarifs « Les tarifs. Tarifs des séances Formule Durée Tarif » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#rythme « À quel rythme ? Une thérapie brève, sans nombre de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#lieux « Au cabinet, chez vous ou en visio. Au cabinet Cent » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 24 min de travail pour 70 min de budget, 0 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /accompagnements, /contact, /infos-pratiques.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/infos-pratiques --seulement=fichiers,mesures
```

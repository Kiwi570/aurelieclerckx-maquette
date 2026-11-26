# Rapport d’audit

Projet : `aurelieclerckx-maquette` · 26/11/2026 14:06:40 · 15 min · 5 page(s) · audit standard

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261126-125156-standard` · version ?v=2
- Échecs : **7**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (13), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (10), souris immobile (4), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 4 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✓ présent | sur les 4 page(s) |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### élément recouvert (3)

- **élément recouvert** — `/` — li#carte-individuel > div.carte-offre-corps > p.carte-offre-meta:nth-of-type(4) « 45 min 65 € » — par li#carte-individuel > div.carte-offre-corps > h3 > a.carte-lien « Thérapie individuelle » _(768×1024 normal, 390×844 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/` — li#carte-couple > div.carte-offre-corps > p.carte-offre-meta:nth-of-type(4) « 60 min 80 € » — par li#carte-couple > div.carte-offre-corps > h3 > a.carte-lien « Thérapie de couple » _(768×1024 normal, 390×844 normal, 1920×1080 normal, 1366×768 normal)_
- **élément recouvert** — `/` — li#carte-famille > div.carte-offre-corps > p.carte-offre-meta:nth-of-type(4) « 60 min 80 € » — par li#carte-famille > div.carte-offre-corps > h3 > a.carte-lien « Thérapie familiale » _(768×1024 normal, 390×844 normal, 1920×1080 normal, 1366×768 normal)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/accompagnements` — a#onglet-individuel « Seul » — 1.23:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### clavier (3)

- **clavier** — `/` — a « Thérapie individuelle » — focus invisible (aucun contour) _(1366×768)_
- **clavier** — `/` — a « Thérapie de couple » — focus invisible (aucun contour) _(1366×768)_
- **clavier** — `/` — a « Thérapie familiale » — focus invisible (aucun contour) _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (5)

- **section sans visuel** — `/` — section#reconnaitre « Vous vous reconnaissez ? Si l’une de ces phrases v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#question « Une question avant de réserver ? Laissez un messag » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#tarifs « Les tarifs. Tarifs des séances Thérapie individuel » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#lieux « Au cabinet, chez vous ou en visio. Au cabinet Cent » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/infos-pratiques` — section#tarifs « Les tarifs. Tarifs des séances Formule Durée Tarif » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (38.4 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/infos-pratiques` — écran différent à la même position après rechargement (5.3 %), voir comparaisons/rechargement-infos-pratiques-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /accompagnements, /contact, /infos-pratiques.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2896 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2764 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2763 ms depuis le premier octet
- Ouverture /infos-pratiques (1366×768) : 2910 ms depuis le premier octet
- Ouverture / (390×844) : 2861 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2799 ms depuis le premier octet
- Ouverture /contact (390×844) : 2775 ms depuis le premier octet
- Ouverture /infos-pratiques (390×844) : 2908 ms depuis le premier octet
- Bords de l’écran : 391 images d’intro, 27 de voile et 96 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /infos-pratiques : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 397, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 165, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité /infos-pratiques 1366×768 (molette) : 0 % d'images lentes sur 220, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1396, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /infos-pratiques 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Vitesse / : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.21 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /infos-pratiques : 0.28 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/accompagnements --seulement=fichiers,mesures,parcours
```

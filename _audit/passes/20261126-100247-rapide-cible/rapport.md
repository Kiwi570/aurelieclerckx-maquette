# Rapport d’audit

Projet : `aurelieclerckx-maquette` · 26/11/2026 11:15:53 · 13 min · 4 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/accompagnements,/infos-pratiques,/contact

## Résumé

- Statut : **16 échec(s)**
- Passe : `20261126-100247-rapide-cible` · version ?v=1
- Échecs : **16**
- À regarder : **25**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (24), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens profonds (14), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (9), souris immobile (4), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 4 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### contraste insuffisant (3)

- **contraste insuffisant** — `/` — div.lieux-grille:nth-of-type(2) > figure.communes > div.communes-carte > span.commune-nom.commune-nom--end:nth-of-type(7) « Court-Saint-Étienne Cabinet » — 4.44:1 (minimum 4.5:1) _(1366×768 normal, 844×390 normal)_
- **contraste insuffisant** — `/` — div.lieux-grille:nth-of-type(2) > figure.communes > div.communes-carte > span.commune-nom.commune-nom--end:nth-of-type(7) « Court-Saint-Étienne » — 4.44:1 (minimum 4.5:1) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/infos-pratiques` — div.conteneur > figure.rythme-schema > ol.rythme-legendes > li:nth-of-type(2) « On fait le point » — 4.44:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### élément recouvert (5)

- **élément recouvert** — `/` — section#tarifs > div.conteneur.tarifs-grille > p.tarifs-lien > a.bouton.bouton--clair « Toutes les infos pratiques » — par section#tarifs > div.conteneur.tarifs-grille > svg.tarifs-fil _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/` — div.appel-texte > div.appel-actions > span.appel-cocon > a.bouton.bouton--clair « Réserver en ligne (s’ouvre dans un nouvel onglet) » — par div.appel-texte > div.appel-actions > span.appel-cocon > svg.appel-fil _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/accompagnements` — section#rendez-vous > div.conteneur > div.appel-actions.fx-fini:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(3) « WhatsApp (s’ouvre dans un nouvel onglet) » — par section#rendez-vous > div.conteneur > svg.appel-page-fil _(390×844 normal)_
- **élément recouvert** — `/contact` — section#fin > div.conteneur > div.appel-actions.fx-fini:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(3) « WhatsApp (s’ouvre dans un nouvel onglet) » — par section#fin > div.conteneur > svg.appel-page-fil _(390×844 normal)_
- **élément recouvert** — `/infos-pratiques` — section#rendez-vous > div.conteneur > div.appel-actions.fx-fini:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(3) « WhatsApp (s’ouvre dans un nouvel onglet) » — par section#rendez-vous > div.conteneur > svg.appel-page-fil _(390×844 normal)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/accompagnements` — section#individuel > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — avec section#couple > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#individuel > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — avec section#famille > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnements` — section#couple > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — avec section#famille > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/contact` — ul.voies > li:nth-of-type(3) > p > a.email « aurelieclerckx.therapeute@gmail.com » — 269 × 19 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/contact` — ul.voies > li:nth-of-type(2) > p > a.voie-tel « 0498 72 06 72 » _(320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/infos-pratiques` — section#debut > div.conteneur.ouv-prix-grille > div.ouv-prix-texte > div.ouv-prix « 65 € séance individuelle, 45 min 80 € couple ou fa » _(844×390 normal, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/infos-pratiques` — div.conteneur.ouv-prix-grille > div.ouv-prix-texte > p.ouv-actions:nth-of-type(3) > a.bouton « Prendre rendez-vous (s’ouvre dans un nouvel onglet » _(844×390 normal, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/infos-pratiques` — ol > li:nth-child(2) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (14)

- **texte de contenu sous 13 px (ordinateur)** — `/` — li#carte-individuel > figure.media.carte-offre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li#carte-couple > figure.media.carte-offre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li#carte-famille > figure.media.carte-offre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#demarche > div.conteneur.demarche-grille > figure.media.demarche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#aurelie > div.aurelie-cote:nth-of-type(2) > figure.media.aurelie-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#rendez-vous > div.conteneur.appel-grille > figure.media.appel-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#debut > div.conteneur:nth-of-type(2) > figure.media.bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#individuel > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#couple > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#famille > div.conteneur.acc-grille > figure.media.acc-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#ateliers > div.conteneur.ateliers-grille > figure.media.ateliers-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.contact-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/infos-pratiques` — section#debut > div.conteneur.ouv-prix-grille > figure.media.ouv-prix-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/infos-pratiques` — section#questions > figure.media.questions-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (5)

- **section sans visuel** — `/` — section#reconnaitre « Vous vous reconnaissez ? Si l’une de ces phrases v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#question « Une question avant de réserver ? Laissez un messag » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#tarifs « Les tarifs. Tarifs des séances Formule Durée Tarif » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#rythme « À quel rythme ? Une thérapie brève, sans nombre de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/infos-pratiques` — section#lieux « Au cabinet, chez vous ou en visio. Au cabinet Cent » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### typographie française (1)

- **typographie française** — `/accompagnements` — section#famille > blockquote.conteneur.acc-citation > p « « L’objectif n’est pas de chercher un responsable, » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 1 étape(s) notée(s), 8 min de travail pour 20 min de budget, 0 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /accompagnements, /contact, /infos-pratiques.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2878 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2799 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2800 ms depuis le premier octet
- Ouverture /infos-pratiques (1366×768) : 2906 ms depuis le premier octet
- film de l'ouverture /infos-pratiques 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2860 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /accompagnements (390×844) : 2792 ms depuis le premier octet
- Ouverture /contact (390×844) : 2792 ms depuis le premier octet
- Ouverture /infos-pratiques (390×844) : 2897 ms depuis le premier octet
- Bords de l’écran : 345 images d’intro, 21 de voile et 76 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /infos-pratiques : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 389, tâche la plus longue 0 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 266, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /infos-pratiques 1366×768 (molette) : 0 % d'images lentes sur 219, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1335, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /infos-pratiques 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /infos-pratiques : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/accompagnements,/contact,/infos-pratiques --seulement=fichiers,mesures
```

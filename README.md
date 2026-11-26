# Maquette : Aurélie Clerckx, thérapeute familiale et conjugale

Maquette de présentation du futur site de https://www.aurelieclerckx-therapeute.be (site actuel sous Wix).
Adresse de la maquette : https://aurelieclerckx-maquette.vercel.app

Direction « Le fil qui se dénoue » : le cocon suspendu de son logo devient le cadre de son portrait ; un seul fil (le cocon, le « tissage » du centre Paren’tissage) revient à trois endroits (l’intro, les nœuds des quatre phrases, l’appel final).
Palette : lin #F4F1EA, sauge pâle #E4E9E1, sauge du logo #647A64, sauge foncé #4A5E4B (boutons), mousse #26332A, argile #A84F35. Typographies : Petrona (titres) et Albert Sans (texte), hébergées avec le site.

## Pages

- `/` Accueil : ouverture (portrait dans le cocon, qu'on peut pousser), les quatre phrases (nœuds qu'on dénoue), les trois accompagnements, lieux (carte des communes qui répond), trouver ma formule, comment ça se passe, Aurélie, appel final.
- `/accompagnements` : sélecteur Seul · À deux · En famille (pour qui, durée, tarif), ateliers en préparation avec « Prévenez-moi ».
- `/infos-pratiques` : tarifs, rythme des séances, questions fréquentes, lieux.
- `/contact` : trois façons de réserver, question avant de réserver (formulaire simulé), accès et zone à domicile, annulation.
- `/404`.

Pages du site actuel non reprises : le blog (deux articles, à ajouter en v2 avec le texte des articles) et les pages légales (voir plus bas).

## Construire

Le site est statique. Les pages sont générées depuis les données : ne jamais modifier les `.html` à la main.

```
node outils/generer.mjs        pages HTML depuis donnees/ et source/
node _audit/audit.mjs          audit standard (avant chaque livraison)
```

- Textes : `donnees/textes/fr.json` ; accompagnements, questions, communes : `donnees/*.json` ; réglages : `donnees/site.json`.
- Pages : `source/pages/*.mjs` ; gabarit commun : `source/gabarits/commun.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Images : `plan-images.json`, produites par le pipeline de la bibliothèque des maquettes (`node _biblio/images/produire.mjs plan-images.json`).

## Fiche à remplir par la cliente

À fournir avant la mise en ligne définitive :
- Mentions légales : à compléter (nom, adresse de l’éditrice, numéro d’entreprise BCE, contact).
- Politique de confidentialité : à compléter (RGPD : usage des données du formulaire, durée de conservation, droits), avec un lien sous le formulaire de contact et sous le « Prévenez-moi » des ateliers.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 26 novembre 2026).
- Numéro d’entreprise (BCE) et, s’il y a lieu, assurance responsabilité professionnelle : à compléter.
- Crédits des illustrations générées : toutes les images marquées « Illustration générée » ont été créées avec Grok (xAI) ; garder la mention sur le site final, ou les remplacer par de vraies photos (cabinet, centre Paren’tissage, détails du lieu).

Ce qui a été retiré ou remplacé faute d’information :
- Horaires : non publiés sur le site actuel. La maquette renvoie à l’agenda en ligne (Mobminder) et dit que des rendez-vous en soirée ou le week-end peuvent être proposés selon les possibilités (page Contact).
- Modalités du cycle de 4 séances à tarif préférentiel : « sur demande », comme sur le site actuel (Accueil, Infos pratiques).
- Ateliers collectifs et groupes de parole : « en préparation », sans date (Accompagnements).
- Photos du cabinet et du centre Paren’tissage : absentes, remplacées par des illustrations générées d’ambiance (toutes les pages).
- Code postal 1490 ajouté à l’adresse du cabinet (Court-Saint-Étienne) : à confirmer.

Incohérences relevées sur le site actuel :
- Une adresse brute de la page d’accueil s’affiche en texte entre les services 02 et 03.
- L’icône Facebook des pages Services et Contact renvoie vers la page de Wix (facebook.com/WixFrancais), pas vers la sienne.
- Coquille « reponsable » sur la page Services.
- Pied de page différent d’une page à l’autre (CGV, termes et conditions, mentions légales, cookies).

## À la mise en ligne définitive

- Brancher : le « Prévenez-moi » des ateliers sur une vraie liste d’envoi.
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), la ligne « Maquette de présentation » et les mentions « à compléter » du pied de page (les remplacer par de vrais liens vers les pages légales).
- Garder : la mention « Illustration générée » sur les images créées par IA, tant qu’elles restent.
- Vérifier : le lien de réservation Mobminder, le numéro WhatsApp, les liens Instagram et Facebook.

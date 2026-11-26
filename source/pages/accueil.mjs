/* Accueil d'Aurélie Clerckx : « Le fil qui se dénoue » (v2).
   Ouverture : son portrait dans le cocon-maison de son logo ([data-iris-centre]) ; on peut pousser le cocon.
   Les quatre phrases sont des nœuds qu'on dénoue : chacun révèle l'accompagnement qui y répond.
   Ordre : ouverture, phrases, accompagnements, lieux, trouver ma formule, comment ça se passe, qui suis-je, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { cocon, ext, email } from '../gabarits/commun.mjs';
import { carteCommunes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-aurelie-1200.webp' };

/* Nœud : la boucle se noue au défilement ; au toucher, elle se retire et le fil se tend. */
const noeud = html`<svg class="noeud" viewBox="0 0 170 56" aria-hidden="true" focusable="false" data-visuel>
  <path class="noeud-boucle" d="M4 30 H52 C 66 30, 86 4, 72 4 C 56 4, 56 44, 80 44 C 104 44, 98 14, 84 18 C 72 22, 94 30, 110 30 H166" pathLength="1"/>
  <path class="noeud-droit" d="M4 30 H166" pathLength="1"/>
</svg>`;

/* Réponse de chaque phrase : l'accompagnement qui y répond (d'après les « pour qui » du site actuel). */
const REPONSES = { p1: ['individuel', 'famille'], p2: ['couple', 'famille'], p3: ['couple'], p4: ['famille', 'individuel'] };

/* Choix du guide « Trouver ma formule » : le premier de chaque groupe est coché, le résultat rendu au départ y correspond. */
const groupe = (c, nom, options) => html`<fieldset class="formule-etape">
  <legend><span class="formule-num" aria-hidden="true"></span>${c.t(`accueil.formule.${nom}`)}</legend>
  <div class="formule-choix">${options.map((o, i) => html`<label class="choix-pastille"><input type="radio" name="formule-${nom}" value="${o}"${i === 0 ? html` checked` : ''}><span>${c.t(`accueil.formule.${o}`)}</span></label>`)}</div>
</fieldset>`;

export default (c) => {
  const k = c.site.contact;
  const offre = c.donnees.accompagnements;
  const parId = Object.fromEntries(offre.map((o) => [o.id, o]));
  const ind = parId.individuel;
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hl"><span class="hl-in">${c.t('accueil.hero.titre1')}</span></span> <span class="hl"><em class="hl-in">${c.t('accueil.hero.titreMot')}</em></span> <span class="hl"><span class="hl-in">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${ext(c, c.site.reservation, c.t('accueil.hero.action'), { classe: 'bouton', attrs: 'data-action-principale data-survol="magnetique" data-grille="retour"' })}
      ${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.hero.secondaire') })}
    </div>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-cocon" data-iris-centre data-effet="cocon" data-grille="manipuler">
    <div class="cocon-balance">
      ${c.media({ nom: 'portrait-aurelie', alt: c.s('accueil.hero.alt'), cadrage: '50% 34%', priorite: true, classe: 'cocon-photo', sizes: '(max-width: 760px) 46vw, 34vw' })}
      ${cocon({ classe: 'cocon-cadre' })}
    </div>
  </div>
</section>

<section class="phrases" id="reconnaitre">
  <div class="conteneur">
    <div class="phrases-tete">
      <h2 data-anime="lignes">${c.t('accueil.phrases.titre')} <em>${c.t('accueil.phrases.titreMot')}</em></h2>
      <p data-anime>${c.t('accueil.phrases.texte')} <span class="indice indice--toucher">${c.t('accueil.phrases.indice')}.</span><span class="indice indice--souris">${c.t('accueil.phrases.indiceSouris')}.</span></p>
    </div>
    <ol class="phrases-liste" data-effet="noeuds" data-grille="fil">
      ${['p1', 'p2', 'p3', 'p4'].map((p) => html`<li class="phrase" id="phrase-${p}">
        <button type="button" class="phrase-bouton" aria-expanded="false" aria-controls="reponse-${p}">
          ${noeud}
          <span class="phrase-texte">${c.t('accueil.phrases.' + p)}</span>
          <span class="phrase-denouer" aria-hidden="true">${c.t('accueil.phrases.denouer')}</span>
        </button>
        <div class="phrase-reponse" id="reponse-${p}">
          <p>${c.t(`accueil.phrases.${p}r`)}</p>
          <p class="phrase-liens">${REPONSES[p].map((id) => c.lien('accompagnements', { ancre: id, classe: 'lien-fleche', texte: html`${parId[id].titre} · ${parId[id].duree} · ${parId[id].prix}` }))}</p>
        </div>
      </li>`)}
    </ol>
  </div>
</section>

<section class="offre conteneur" id="accompagnements">
  <div class="tete-section">
    <p class="surtitre">${c.t('accueil.offre.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.offre.titre')} ${c.t('accueil.offre.titreMot')}</h2>
    <p data-anime>${c.t('accueil.offre.texte')}</p>
  </div>
  <ul class="offre-cartes" data-anime="cascade">
    ${offre.map((o) => html`<li class="carte-offre" id="carte-${o.id}">
      ${c.media({ nom: o.image, alt: o.alt, cadrage: '50% 55%', classe: 'carte-offre-media', sizes: '(max-width: 760px) 92vw, 30vw' })}
      <div class="carte-offre-corps">
        <p class="carte-offre-court">${o.court}</p>
        <h3>${c.lien('accompagnements', { ancre: o.id, classe: 'carte-lien', texte: o.titre, attrs: 'data-superpose' })}</h3>
        <p>${o.phrase}</p>
        <p class="carte-offre-lieux">${c.t('accueil.offre.lieux')}</p>
        <p class="carte-offre-meta" data-prix><span>${o.duree}</span><strong>${o.prix}</strong></p>
        <p class="carte-offre-decouvrir" aria-hidden="true">${c.t('accueil.offre.decouvrir')}</p>
      </div>
    </li>`)}
  </ul>
</section>

<section class="lieux" id="lieux">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.lieux.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.lieux.titre')} ${c.t('accueil.lieux.titreMot')}</h2>
    </div>
    <div class="lieux-grille">
      ${carteCommunes(c, { interactive: true })}
      <ul class="lieux-liste" data-anime="cascade">
        <li><h3>${c.t('accueil.lieux.cabinetT')}</h3><p>${c.t('accueil.lieux.cabinet')}</p><p>${c.lien('contact', { ancre: 'acces', classe: 'lien-fleche', texte: c.t('accueil.lieux.acces') })}</p></li>
        <li><h3>${c.t('accueil.lieux.domicileT')}</h3><p>${c.t('accueil.lieux.domicileCourt')}</p></li>
        <li><h3>${c.t('accueil.lieux.visioT')}</h3><p>${c.t('accueil.lieux.visio')}</p><p>${c.lien('contact', { ancre: 'question', params: 'lieu=visio', classe: 'lien-fleche', texte: c.t('commun.contact') })}</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="formule fond-mousse" id="formule">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.formule.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.formule.titre')}</h2>
      <p data-anime>${c.t('accueil.formule.texte')}</p>
    </div>
    <form class="formule-guide" data-effet="formule" data-grille="manipuler" action="#" aria-label="${c.s('accueil.formule.titre')}">
      <svg class="formule-fil" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 10 H1000" pathLength="1"/></svg>
      <div class="formule-etapes">
        ${groupe(c, 'q1', ['moi', 'couple', 'famille'])}
        ${groupe(c, 'q2', ['cabinet', 'domicile', 'visio'])}
        ${groupe(c, 'q3', ['jour', 'soir'])}
      </div>
      <div class="formule-resultat" aria-live="polite" data-visuel>
        <p class="formule-resultat-titre">${c.t('accueil.formule.resultat')}</p>
        <p class="formule-nom" data-formule-nom>${ind.titre}</p>
        <p class="formule-prix" data-prix><strong data-formule-prix>${ind.prix}</strong><span data-formule-duree>${ind.duree}</span></p>
        <p class="formule-lieu" data-formule-lieu>${c.t('accueil.formule.lieuCabinet')}</p>
        <p class="formule-note" data-formule-note>${c.t('accueil.formule.noteCabinet')}</p>
        <p class="formule-actions">
          <span data-formule-reserver>${ext(c, c.site.reservation, c.t('accueil.formule.reserver'), { classe: 'bouton bouton--clair' })}</span>
          ${c.lien('contact', { ancre: 'question', params: 'formule=individuel&lieu=visio', classe: 'bouton bouton--clair', texte: c.t('accueil.formule.convenir'), attrs: 'data-formule-convenir hidden' })}
          ${c.lien('contact', { ancre: 'question', params: 'formule=individuel&lieu=cabinet', classe: 'lien-fleche', texte: c.t('accueil.formule.question'), attrs: 'data-formule-question' })}
        </p>
        <p class="formule-cycle">${c.t('accueil.formule.cycle')} ${c.lien('infos-pratiques', { classe: 'formule-infos', texte: c.t('accueil.formule.infos') })}</p>
      </div>
      <script type="application/json" data-formule-donnees>${brut(JSON.stringify({
        formules: Object.fromEntries(offre.map((o) => [o.id, { titre: o.titre, duree: o.duree, prix: o.prix }])),
        lieux: { cabinet: c.s('accueil.formule.lieuCabinet'), domicile: c.s('accueil.formule.lieuDomicile'), visio: c.s('accueil.formule.lieuVisio') },
        notes: { cabinet: c.s('accueil.formule.noteCabinet'), domicileJour: c.s('accueil.formule.noteDomicileJour'), domicileSoir: c.s('accueil.formule.noteDomicileSoir'), visio: c.s('accueil.formule.noteVisio') },
        actions: { reserver: c.s('accueil.formule.reserver'), convenir: c.s('accueil.formule.convenir') },
        supplement: 15,
      }).replace(/</g, '\\u003c'))}</script>
    </form>
  </div>
</section>

<section class="demarche" id="demarche">
  <div class="conteneur demarche-grille">
    ${c.media({ nom: 'grok/demarche', alt: c.s('accueil.demarche.alt'), cadrage: '50% 55%', classe: 'demarche-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    <div class="demarche-texte">
      <p class="surtitre">${c.t('accueil.demarche.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.demarche.titre')} ${c.t('accueil.demarche.titreMot')}</h2>
      <p data-anime>${c.t('accueil.demarche.texte')}</p>
      <div class="etapes" data-effet="couture">
        <svg class="couture" viewBox="0 0 8 400" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-visuel><path d="M4 0 V400"/></svg>
        <ol>${[1, 2, 3, 4].map((n) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${n}</span><h3>${c.t(`accueil.demarche.e${n}t`)}</h3><p>${c.t(`accueil.demarche.e${n}`)}</p></li>`)}</ol>
      </div>
      <p class="demarche-rythme" data-anime>${c.t('accueil.demarche.rythme')}</p>
    </div>
  </div>
</section>

<section class="aurelie" id="aurelie">
  <div class="conteneur aurelie-grille">
    <div class="aurelie-texte">
      <p class="surtitre">${c.t('accueil.aurelie.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.aurelie.titre')} ${c.t('accueil.aurelie.titreMot')}</h2>
      <p data-anime>${c.t('accueil.aurelie.texte1')}</p>
      <p data-anime>${c.t('accueil.aurelie.texte2')}</p>
      <p class="valeurs" data-anime>${c.t('accueil.aurelie.valeurs')}</p>
    </div>
    <div class="aurelie-cote">
      ${c.media({ nom: 'grok/maison-rangee', alt: c.s('accueil.aurelie.alt'), cadrage: '55% 50%', classe: 'aurelie-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
      <div class="formations">
        <h3>${c.t('accueil.aurelie.formationsTitre')}</h3>
        <ul data-anime="cascade">${[1, 2, 3, 4].map((n) => html`<li>${c.t(`accueil.aurelie.f${n}`)}</li>`)}</ul>
      </div>
    </div>
  </div>
</section>

<section class="appel fond-mousse" id="rendez-vous">
  <div class="conteneur appel-grille">
    <div class="appel-texte">
      <h2 data-anime="lignes">${c.t('accueil.appel.titre')} <em>${c.t('accueil.appel.titreMot')}</em></h2>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <div class="appel-actions">
        <span class="appel-cocon" data-effet="appel-cocon">
          <svg class="appel-fil" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-visuel><path d="M160 6 C 260 4, 316 30, 314 62 C 312 98, 240 116, 160 114 C 76 112, 6 96, 6 60 C 6 24, 70 8, 172 10" pathLength="1"/></svg>
          ${ext(c, c.site.reservation, c.t('accueil.appel.reserver'), { classe: 'bouton bouton--clair', attrs: 'data-survol="magnetique"' })}
        </span>
        <a class="bouton bouton--contour" href="tel:${k.telephoneLien}">${c.t('commun.appeler')} ${k.telephone}</a>
        ${ext(c, k.whatsapp, c.t('commun.whatsapp'), { classe: 'bouton bouton--contour' })}
      </div>
      <p class="appel-email" data-anime><a href="mailto:${k.email}" class="email">${email(k.email)}</a></p>
    </div>
    ${c.media({ nom: 'grok/porte-ouverte', alt: c.s('accueil.appel.alt'), cadrage: '50% 50%', classe: 'appel-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
};

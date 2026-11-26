/* Infos pratiques et tarifs : ouverture « prix en très grand » à côté d'une photo calme,
   tableau des tarifs, rythme des séances (schéma illustratif), questions fréquentes, lieux et appel final. */
import { html } from '../../outils/gabarit.mjs';
import { ext } from '../gabarits/commun.mjs';
import { appelPage, picto } from '../gabarits/blocs.mjs';

export const page = { cle: 'infos-pratiques', fichier: 'infos-pratiques', imagePartage: 'grok/infos-ouverture-1200.webp' };

/* Séances de l'exemple : quatre rapprochées (toutes les deux semaines), un point, puis plus espacées. */
const SEANCES = [60, 170, 280, 390, 640, 880, 1120];

export default (c) => {
  const [ind, cou, fam] = c.donnees.accompagnements;
  return html`
<section class="ouv ouv--prix" id="debut">
  <div class="conteneur ouv-prix-grille">
    <div class="ouv-prix-texte">
      <p class="surtitre" data-ouv-suite>${c.t('infos.ouverture.surtitre')}</p>
      <h1 class="ouv-titre"><span class="hl"><span class="hl-in">${c.t('infos.ouverture.titre')}</span></span> <span class="hl"><em class="hl-in">${c.t('infos.ouverture.titreMot')}</em></span></h1>
      <p class="ouv-texte masque-ecran-bas" data-ouv-suite>${c.t('infos.ouverture.texte')}</p>
      <div class="ouv-prix" data-effet="prix" data-info-cle>
        <p class="prix-ligne" data-prix><span class="hl"><strong class="hl-in">${c.t('accueil.tarifs.p1')}</strong></span><span class="prix-quoi" data-ouv-suite>${c.t('infos.ouverture.p1t')}</span></p>
        <p class="prix-ligne" data-prix><span class="hl"><strong class="hl-in">${c.t('accueil.tarifs.p2')}</strong></span><span class="prix-quoi" data-ouv-suite>${c.t('infos.ouverture.p2t')}</span></p>
        <svg class="prix-fil" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 14 C 80 4, 150 22, 230 12 S 340 6, 398 14" pathLength="1"/></svg>
      </div>
      <p class="ouv-actions" data-ouv-suite>${ext(c, c.site.reservation, c.t('commun.actionEntete'), { classe: 'bouton', attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    </div>
    ${c.media({ nom: 'grok/infos-ouverture', alt: c.s('infos.ouverture.alt'), cadrage: '50% 60%', priorite: true, classe: 'ouv-prix-media', sizes: '(max-width: 760px) 92vw, 42vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  </div>
</section>

<section class="tableau-tarifs conteneur" id="tarifs">
  <h2 data-anime="lignes">${c.t('infos.tableau.titre')} ${c.t('infos.tableau.titreMot')}</h2>
  <div class="tableau-cadre">
    <table>
      <caption class="visuellement-cache">${c.t('infos.tableau.legende')}</caption>
      <thead><tr><th scope="col">${c.t('infos.tableau.colFormule')}</th><th scope="col">${c.t('infos.tableau.colDuree')}</th><th scope="col">${c.t('infos.tableau.colTarif')}</th></tr></thead>
      <tbody data-anime="cascade">
        <tr><th scope="row">${c.t('infos.tableau.individuel')}</th><td data-l="${c.s('infos.tableau.colDuree')}">${ind.duree}</td><td data-prix data-l="${c.s('infos.tableau.colTarif')}"><strong>${ind.prix}</strong></td></tr>
        <tr><th scope="row">${c.t('infos.tableau.couple')}</th><td data-l="${c.s('infos.tableau.colDuree')}">${cou.duree}</td><td data-prix data-l="${c.s('infos.tableau.colTarif')}"><strong>${cou.prix}</strong></td></tr>
        <tr><th scope="row">${c.t('infos.tableau.famille')}</th><td data-l="${c.s('infos.tableau.colDuree')}">${fam.duree}</td><td data-prix data-l="${c.s('infos.tableau.colTarif')}"><strong>${fam.prix}</strong></td></tr>
        <tr><th scope="row">${c.t('infos.tableau.domicileJour')}</th><td class="td-tiret" data-l="${c.s('infos.tableau.colDuree')}">${c.t('infos.tableau.tiret')}</td><td data-l="${c.s('infos.tableau.colTarif')}">${c.t('infos.tableau.sansSupplement')}</td></tr>
        <tr><th scope="row">${c.t('infos.tableau.domicileSoir')}</th><td class="td-tiret" data-l="${c.s('infos.tableau.colDuree')}">${c.t('infos.tableau.tiret')}</td><td data-prix data-l="${c.s('infos.tableau.colTarif')}"><strong>${c.t('infos.tableau.supplement')}</strong></td></tr>
        <tr><th scope="row">${c.t('infos.tableau.cycle')}</th><td class="td-tiret" data-l="${c.s('infos.tableau.colDuree')}">${c.t('infos.tableau.tiret')}</td><td data-l="${c.s('infos.tableau.colTarif')}">${c.t('infos.tableau.cycleTarif')}</td></tr>
      </tbody>
    </table>
    <p class="tableau-note">${c.t('infos.tableau.mutuelle')}</p>
  </div>
</section>

<section class="rythme" id="rythme">
  <div class="conteneur">
    <div class="tete-section">
      <h2 data-anime="lignes">${c.t('infos.rythme.titre')} ${c.t('infos.rythme.titreMot')}</h2>
      <p data-anime>${c.t('infos.rythme.texte')}</p>
    </div>
    <figure class="rythme-schema" data-effet="rythme">
      <svg class="rythme-horizontal" viewBox="0 0 1180 120" role="img" aria-label="${c.s('infos.rythme.schema')}" data-visuel>
        <path class="rythme-fil" d="M0 60 H1180" pathLength="1"/>
        <path class="rythme-point" d="M515 18 V102" />
        ${SEANCES.map((x) => html`<g class="rythme-noeud"><circle cx="${x}" cy="60" r="14"/><path d="M${x - 8} 60 C ${x - 8} 48, ${x + 8} 48, ${x + 8} 60 S ${x - 8} 72, ${x - 8} 60" /></g>`)}
      </svg>
      <svg class="rythme-vertical" viewBox="0 0 120 1180" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
        <path class="rythme-fil" d="M60 0 V1180" pathLength="1"/>
        <path class="rythme-point" d="M18 515 H102" />
        ${SEANCES.map((y) => html`<g class="rythme-noeud"><circle cx="60" cy="${y}" r="22"/><path d="M48 ${y} C 48 ${y - 16}, 72 ${y - 16}, 72 ${y} S 48 ${y + 16}, 48 ${y}" /></g>`)}
      </svg>
      <ol class="rythme-legendes">
        <li>${c.t('infos.rythme.debut')}</li>
        <li>${c.t('infos.rythme.point')}</li>
        <li>${c.t('infos.rythme.suite')}</li>
      </ol>
      <figcaption>${c.t('infos.rythme.legende')}</figcaption>
    </figure>
  </div>
</section>

<section class="questions conteneur" id="questions">
  <div class="questions-liste">
    <h2 data-anime="lignes">${c.t('infos.questions.titre')} ${c.t('infos.questions.titreMot')}</h2>
    ${c.donnees.faq.map((f) => html`<details class="faq-item" id="q-${f.id}" data-anime><summary>${f.q}</summary><p>${f.r}</p></details>`)}
  </div>
  ${c.media({ nom: 'grok/plaid-panier', alt: c.s('infos.questions.alt'), cadrage: '50% 60%', classe: 'questions-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-anime="rideau"' })}
</section>

<section class="lieux-courts" id="lieux">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('infos.lieux.titre')} ${c.t('infos.lieux.titreMot')}</h2>
    <ul class="lieux-cartes">
      <li>${picto('cabinet')}<h3>${c.t('accueil.lieux.cabinetT')}</h3><p>${c.t('accueil.lieux.cabinet')}</p></li>
      <li>${picto('domicile')}<h3>${c.t('accueil.lieux.domicileT')}</h3><p>${c.t('accueil.lieux.domicile')}</p></li>
      <li>${picto('visio')}<h3>${c.t('accueil.lieux.visioT')}</h3><p>${c.t('accueil.lieux.visio')}</p></li>
    </ul>
    <p data-anime>${c.lien('contact', { ancre: 'acces', classe: 'lien-fleche', texte: c.t('infos.lieux.lien') })}</p>
  </div>
</section>

${appelPage(c, { titre: 'accueil.appel.titre', mot: 'accueil.appel.titreMot', texte: 'accueil.appel.texte' })}
`;
};

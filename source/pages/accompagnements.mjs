/* Accompagnements : ouverture « grand titre puis bandeau » (le bandeau s'ouvre depuis une fente),
   puis un chapitre par accompagnement, les ateliers en préparation et l'appel final. */
import { html } from '../../outils/gabarit.mjs';
import { ext } from '../gabarits/commun.mjs';
import { appelPage } from '../gabarits/blocs.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'grok/accompagnements-ouverture-1200.webp' };

export default (c) => {
  const offre = c.donnees.accompagnements;
  return html`
<section class="ouv ouv--bandeau" id="debut">
  <div class="conteneur ouv-bandeau-tete">
    <p class="surtitre" data-ouv-suite>${c.t('accompagnements.ouverture.surtitre')}</p>
    <h1 class="ouv-titre"><span class="hl"><span class="hl-in">${c.t('accompagnements.ouverture.titre')}</span></span> <span class="hl"><em class="hl-in">${c.t('accompagnements.ouverture.titreMot')}</em></span></h1>
    <div class="ouv-bandeau-bas">
      <p class="ouv-texte masque-ecran-bas" data-ouv-suite>${c.t('accompagnements.ouverture.texte')}</p>
      <div class="ouv-actions" data-ouv-suite>
        ${ext(c, c.site.reservation, c.t('commun.actionEntete'), { classe: 'bouton', attrs: 'data-action-principale data-survol="magnetique"' })}
        <p class="ouv-info" data-info-cle>${c.t('accompagnements.ouverture.info')}</p>
      </div>
    </div>
  </div>
  <div class="conteneur">
    ${c.media({ nom: 'grok/accompagnements-ouverture', alt: c.s('accompagnements.ouverture.alt'), cadrage: '50% 60%', priorite: true, classe: 'bandeau-media', sizes: '(max-width: 760px) 92vw, 1240px', attrs: 'data-effet="bandeau" data-iris-centre' })}
  </div>
  <nav class="conteneur sous-nav" aria-label="${c.s('accompagnements.ouverture.sommaire')}" data-ouv-suite>
    <ul>${offre.map((o) => html`<li><a href="#${o.id}">${o.court}</a></li>`)}<li><a href="#ateliers">${c.t('accompagnements.ateliers.etat')}</a></li></ul>
  </nav>
</section>

${offre.map((o, i) => html`<section class="acc${i % 2 ? ' acc--inverse acc--sauge' : ''}" id="${o.id}">
  ${o.id === 'famille' ? html`<blockquote class="conteneur acc-citation"><p data-anime="lignes">${c.t('accompagnements.citation')}</p></blockquote>` : ''}
  <div class="conteneur acc-grille">
    ${c.media({ nom: o.image, alt: o.alt, cadrage: '50% 55%', classe: 'acc-media', sizes: '(max-width: 760px) 92vw, 44vw', attrs: i % 2 ? 'data-fx="parallaxe"' : 'data-anime="rideau"' })}
    <div class="acc-texte">
      <p class="surtitre">${o.court}</p>
      <h2 data-anime="lignes">${o.titre}</h2>
      <p class="acc-phrase" data-anime>${o.phrase}</p>
      <dl class="acc-meta" data-prix>
        <div><dt>${c.t('accompagnements.duree')}</dt><dd>${o.duree}</dd></div>
        <div><dt>${c.t('accompagnements.tarif')}</dt><dd>${o.prix}</dd></div>
      </dl>
      <h3>${c.t('accompagnements.pourQui')}</h3>
      <ul class="acc-liste" data-anime="cascade">${o.pourQui.map((x) => html`<li>${x}</li>`)}</ul>
      <p class="acc-note">${o.note}</p>
      <p class="acc-actions">
        ${ext(c, c.site.reservation, c.t('accompagnements.reserver'), { classe: 'bouton' })}
        ${c.lien('contact', { ancre: 'question', params: `formule=${o.id}`, classe: 'lien-fleche', texte: c.t('accompagnements.question') })}
      </p>
    </div>
  </div>
</section>`)}

<section class="ateliers" id="ateliers">
  <div class="conteneur ateliers-grille">
    ${c.media({ nom: 'grok/ateliers', alt: c.s('accompagnements.ateliers.alt'), cadrage: '50% 55%', classe: 'ateliers-media', sizes: '(max-width: 760px) 92vw, 52vw', attrs: 'data-fx="zoom"' })}
    <div class="ateliers-texte">
      <p class="pastille">${c.t('accompagnements.ateliers.etat')}</p>
      <h2 data-anime="lignes">${c.t('accompagnements.ateliers.titre')} <em>${c.t('accompagnements.ateliers.titreMot')}</em></h2>
      <p data-anime>${c.t('accompagnements.ateliers.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'question', params: 'formule=ateliers', classe: 'lien-fleche', texte: c.t('accompagnements.ateliers.action') })}</p>
    </div>
  </div>
</section>

${appelPage(c, { titre: 'accompagnements.hesiter.titre', mot: 'accompagnements.hesiter.titreMot', texte: 'accompagnements.hesiter.texte' })}
`;
};

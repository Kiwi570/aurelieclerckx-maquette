/* Accompagnements (v2) : ouverture « grand titre puis bandeau » (le bandeau s'ouvre depuis une fente),
   puis un sélecteur « Seul · À deux · En famille » : le chapitre choisi glisse en place (sans JavaScript, les trois se suivent).
   Chaque chapitre garde son lien direct (#individuel, #couple, #famille). Puis les ateliers (« Prévenez-moi ») et l'appel final. */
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
</section>

<section class="formules" id="formules" data-onglets>
  <div class="conteneur">
    <div class="onglets" role="tablist" aria-label="${c.s('accompagnements.ouverture.onglets')}">
      ${offre.map((o, i) => html`<a class="onglet" role="tab" id="onglet-${o.id}" href="#${o.id}" aria-controls="${o.id}" aria-selected="${i === 0 ? 'true' : 'false'}" data-sans-transition>${o.court}</a>`)}
    </div>
  </div>
  ${offre.map((o, i) => html`<div class="acc${i === 1 ? ' acc--inverse' : ''}${i === 0 ? ' actif' : ''}" id="${o.id}" role="tabpanel" aria-labelledby="onglet-${o.id}" data-onglet-panneau>
    ${o.id === 'famille' ? html`<blockquote class="conteneur acc-citation"><p data-anime="lignes">${c.t('accompagnements.citation')}</p></blockquote>` : ''}
    <div class="conteneur acc-grille">
      ${c.media({ nom: o.image, alt: o.alt, cadrage: '50% 55%', classe: 'acc-media', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="parallaxe"' })}
      <div class="acc-texte">
        <p class="surtitre">${o.court}</p>
        <h2>${o.titre}</h2>
        <p class="acc-phrase">${o.phrase}</p>
        <dl class="acc-meta" data-prix>
          <div><dt>${c.t('accompagnements.duree')}</dt><dd>${o.duree}</dd></div>
          <div><dt>${c.t('accompagnements.tarif')}</dt><dd>${o.prix}</dd></div>
        </dl>
        <h3>${c.t('accompagnements.pourQui')}</h3>
        <ul class="acc-liste">${o.pourQui.map((x) => html`<li>${x}</li>`)}</ul>
        <p class="acc-note">${o.note}</p>
        <p class="acc-actions">
          ${ext(c, c.site.reservation, c.t('accompagnements.reserver'), { classe: 'bouton' })}
          ${c.lien('contact', { ancre: 'question', params: `formule=${o.id}`, classe: 'lien-fleche', texte: c.t('accompagnements.question') })}
        </p>
      </div>
    </div>
  </div>`)}
</section>

<section class="ateliers" id="ateliers">
  <div class="conteneur ateliers-grille">
    ${c.media({ nom: 'grok/ateliers', alt: c.s('accompagnements.ateliers.alt'), cadrage: '50% 55%', classe: 'ateliers-media', sizes: '(max-width: 760px) 92vw, 52vw', attrs: 'data-fx="zoom"' })}
    <div class="ateliers-texte">
      <p class="pastille">${c.t('accompagnements.ateliers.etat')}</p>
      <h2 data-anime="lignes">${c.t('accompagnements.ateliers.titre')} ${c.t('accompagnements.ateliers.titreMot')}</h2>
      <p data-anime>${c.t('accompagnements.ateliers.texte')}</p>
      <form class="prevenir" data-formulaire action="#" novalidate data-anime>
        <div class="champ prevenir-champ"><label for="p-email">${c.t('accompagnements.ateliers.email')}</label><input id="p-email" name="email" type="email" autocomplete="email" required></div>
        <button type="submit" class="bouton">${c.t('accompagnements.ateliers.prevenir')}</button>
        <p class="mention-donnees">${c.t('accompagnements.ateliers.donnees')}</p>
        <p data-message-envoi role="status" tabindex="-1" hidden data-texte="${c.s('accompagnements.ateliers.envoi')}"></p>
      </form>
    </div>
  </div>
</section>

${appelPage(c, { titre: 'accompagnements.hesiter.titre', mot: 'accompagnements.hesiter.titreMot', texte: 'accompagnements.hesiter.texte' })}
`;
};

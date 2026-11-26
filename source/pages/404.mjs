/* Page 404 : la pelote emmêlée. */
import { html } from '../../outils/gabarit.mjs';
export const page = { cle: '404', fichier: '404', partage: false };
export default (c) => html`
<section class="ouv introuvable conteneur" id="debut">
  <div class="introuvable-texte">
    <h1 class="ouv-titre"><span class="hl"><span class="hl-in">${c.t('introuvable.titre')}</span></span> <span class="hl"><em class="hl-in">${c.t('introuvable.titreMot')}</em></span></h1>
    <p class="ouv-texte" data-ouv-suite>${c.t('introuvable.texte')}</p>
    <p data-ouv-suite>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
  </div>
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '60% 50%', priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 92vw, 50vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
</section>
`;

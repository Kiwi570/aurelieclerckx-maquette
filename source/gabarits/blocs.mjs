/* Blocs partagés entre les pages : carte des communes, appel final des pages intérieures, pictogrammes au fil. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ext, email } from './commun.mjs';

/* Carte des communes desservies à domicile, autour du cabinet (schéma, positions réelles approximatives). */
export function carteCommunes(c, { interactive = false } = {}) {
  return html`<figure class="communes" data-effet="communes">
      <div class="communes-carte" role="img" aria-label="${c.s('accueil.lieux.carte')}" data-visuel>
        <svg viewBox="0 0 600 440" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path class="communes-zone" d="M30 100 C 60 30, 250 20, 400 40 C 520 55, 600 50, 585 120 C 570 190, 520 230, 520 300 C 520 380, 520 430, 460 432 C 400 434, 405 380, 410 340 C 415 300, 330 270, 240 250 C 140 228, 10 190, 30 100 Z" pathLength="1"/>
          ${c.donnees.communes.map((v, i) => html`<g class="commune${v.cabinet ? ' commune--cabinet' : ''}" style="--i:${i}" data-commune="${v.nom}"><circle cx="${v.x}" cy="${v.y}" r="${v.cabinet ? 9 : 6}"/>${v.cabinet ? html`<circle class="commune-anneau" cx="${v.x}" cy="${v.y}" r="18"/>` : ''}</g>`)}
        </svg>
        ${c.donnees.communes.map((v, i) => html`<span class="commune-nom commune-nom--${v.pos}${v.cabinet ? ' commune-nom--cabinet' : ''}" style="left:${(v.x / 6).toFixed(2)}%;top:${(v.y / 4.4).toFixed(2)}%;--i:${i}" data-repere aria-hidden="true">${v.nom}${v.cabinet ? html`<small>${c.t('accueil.lieux.cabinetRepere')}</small>` : ''}</span>`)}
      </div>
      <figcaption>${c.t('accueil.lieux.carteLegende')}</figcaption>
      ${interactive ? html`<div class="communes-choix" data-communes-choix>
        <ul aria-label="${c.s('accueil.lieux.communesTitre')}">${c.donnees.communes.map((v) => html`<li><button type="button" class="commune-bouton" aria-pressed="false" data-commune="${v.nom}" data-texte="${v.cabinet ? c.s('accueil.lieux.iciCabinet') : c.s('accueil.lieux.ici').replace('{commune}', v.nom)}">${v.nom}</button></li>`)}</ul>
        <p class="communes-info" aria-live="polite" data-communes-info>${c.t('accueil.lieux.choisir')}</p>
      </div>` : ''}
    </figure>`;
}

/* Appel final des pages intérieures, sur le fond mousse (le pied de page le prolonge). */
export function appelPage(c, { titre, mot, texte, id = 'rendez-vous' }) {
  const k = c.site.contact;
  return html`<section class="appel-page fond-mousse" id="${id}">
  <div class="conteneur">
    <div>
      <h2 data-anime="lignes">${c.t(titre)} <em>${c.t(mot)}</em></h2>
      <p data-anime>${c.t(texte)}</p>
      <p class="appel-email" data-anime><a href="mailto:${k.email}" class="email">${email(k.email)}</a></p>
    </div>
    <div class="appel-actions" data-anime="cascade">
      ${ext(c, c.site.reservation, c.t('commun.actionEntete'), { classe: 'bouton bouton--clair', attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="tel:${k.telephoneLien}">${c.t('commun.appeler')} ${k.telephone}</a>
      ${ext(c, k.whatsapp, c.t('commun.whatsapp'), { classe: 'bouton bouton--contour' })}
    </div>
    <svg class="appel-page-fil" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-fx="trace" data-visuel data-grille="fil"><path d="M-10 90 C 240 100, 420 30, 560 40 C 660 48, 650 110, 590 104 C 540 98, 560 34, 660 40 C 820 50, 980 104, 1210 70" fill="none"/></svg>
  </div>
</section>`;
}

/* Pictogrammes au fil (cabinet, domicile, visio), tracés au défilement. */
const PICTOS = {
  cabinet: '<path d="M8 30 L32 12 L56 30"/><path d="M16 26 C 10 36, 12 52, 32 56 C 52 52, 54 36, 48 26"/><path d="M32 2 V12"/>',
  domicile: '<path d="M6 30 L32 8 L58 30"/><path d="M14 24 V56 H50 V24"/><path d="M27 56 V40 H37 V56"/>',
  visio: '<rect x="6" y="12" width="52" height="34" rx="6"/><path d="M22 56 H42"/><path d="M32 46 V56"/><circle cx="32" cy="29" r="7"/>',
};
export const picto = (nom) => html`<svg class="picto" viewBox="0 0 64 64" aria-hidden="true" focusable="false" data-fx="trace" data-visuel>${brut(PICTOS[nom] || '')}</svg>`;

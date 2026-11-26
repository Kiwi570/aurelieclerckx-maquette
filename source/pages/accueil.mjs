/* Accueil d'Aurélie Clerckx : « Le fil qui se dénoue ».
   Ouverture : son portrait dans le cocon-maison de son logo ([data-iris-centre]), l'intro dessine le logo puis s'ouvre sur lui.
   Le fil ne revient qu'à deux endroits : les nœuds des quatre phrases, et le cocon qui entoure le bouton de l'appel final. */
import { html } from '../../outils/gabarit.mjs';
import { cocon, ext, email } from '../gabarits/commun.mjs';
import { carteCommunes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-aurelie-1200.webp' };

/* Nœud : un trait avec une boucle, et le même trait droit ; au défilement, la boucle se retire et le trait se tend. */
const noeud = html`<svg class="noeud" viewBox="0 0 170 56" aria-hidden="true" focusable="false" data-visuel>
  <path class="noeud-boucle" d="M4 30 H52 C 66 30, 86 4, 72 4 C 56 4, 56 44, 80 44 C 104 44, 98 14, 84 18 C 72 22, 94 30, 110 30 H166" pathLength="1"/>
  <path class="noeud-droit" d="M4 30 H166" pathLength="1"/>
</svg>`;

export default (c) => {
  const k = c.site.contact;
  const offre = c.donnees.accompagnements;
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="hl"><span class="hl-in">${c.t('accueil.hero.titre1')}</span></span> <span class="hl"><em class="hl-in">${c.t('accueil.hero.titreMot')}</em></span> <span class="hl"><span class="hl-in">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${ext(c, c.site.reservation, c.t('accueil.hero.action'), { classe: 'bouton', attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.hero.secondaire') })}
    </div>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-cocon" data-iris-centre data-effet="cocon">
    <div class="cocon-balance">
      ${c.media({ nom: 'portrait-aurelie', alt: c.s('accueil.hero.alt'), cadrage: '50% 34%', priorite: true, classe: 'cocon-photo', sizes: '(max-width: 760px) 70vw, 34vw' })}
      ${cocon({ classe: 'cocon-cadre' })}
    </div>
  </div>
</section>

<section class="phrases" id="reconnaitre">
  <div class="conteneur phrases-grille">
    <div class="phrases-tete">
      <h2 data-anime="lignes">${c.t('accueil.phrases.titre')} <em>${c.t('accueil.phrases.titreMot')}</em></h2>
      <p data-anime>${c.t('accueil.phrases.texte')}</p>
      <p data-anime>${c.lien('accompagnements', { classe: 'lien-fleche', texte: c.t('accueil.hero.secondaire') })}</p>
    </div>
    <ol class="phrases-liste" data-effet="noeuds" data-grille="fil">
      ${['p1', 'p2', 'p3', 'p4'].map((p) => html`<li class="phrase">${noeud}<blockquote><p>${c.t('accueil.phrases.' + p)}</p></blockquote></li>`)}
    </ol>
  </div>
</section>

<section class="offre conteneur" id="accompagnements">
  <div class="tete-section">
    <p class="surtitre">${c.t('accueil.offre.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.offre.titre')} <em>${c.t('accueil.offre.titreMot')}</em></h2>
    <p data-anime>${c.t('accueil.offre.texte')}</p>
  </div>
  <ul class="offre-cartes" data-anime="cascade">
    ${offre.map((o) => html`<li class="carte-offre" id="carte-${o.id}">
      ${c.media({ nom: o.image, alt: o.alt, cadrage: '50% 55%', classe: 'carte-offre-media', sizes: '(max-width: 760px) 92vw, 30vw' })}
      <div class="carte-offre-corps">
        <p class="carte-offre-court">${o.court}</p>
        <h3>${o.titre}</h3>
        <p>${o.phrase}</p>
        <p class="carte-offre-meta" data-prix><span>${o.duree}</span><strong>${o.prix}</strong></p>
        <p class="carte-offre-actions">${c.lien('accompagnements', { ancre: o.id, classe: 'lien-fleche', texte: c.t('accueil.offre.plus') })}${ext(c, c.site.reservation, c.t('accueil.offre.reserver'), { classe: 'bouton bouton--petit' })}</p>
      </div>
    </li>`)}
  </ul>
  <p class="offre-ateliers" data-anime>${c.lien('accompagnements', { ancre: 'ateliers', texte: c.t('accueil.offre.ateliers') })}</p>
</section>

<section class="demarche" id="demarche">
  <div class="conteneur demarche-grille">
    ${c.media({ nom: 'grok/demarche', alt: c.s('accueil.demarche.alt'), cadrage: '50% 55%', classe: 'demarche-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    <div class="demarche-texte">
      <p class="surtitre">${c.t('accueil.demarche.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.demarche.titre')} <em>${c.t('accueil.demarche.titreMot')}</em></h2>
      <p data-anime>${c.t('accueil.demarche.texte')}</p>
      <div class="etapes" data-effet="couture">
        <svg class="couture" viewBox="0 0 8 400" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-visuel><path d="M4 0 V400"/></svg>
        <ol>${[1, 2, 3, 4].map((n) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${n}</span><h3>${c.t(`accueil.demarche.e${n}t`)}</h3><p>${c.t(`accueil.demarche.e${n}`)}</p></li>`)}</ol>
      </div>
      <p class="demarche-rythme" data-anime>${c.t('accueil.demarche.rythme')}</p>
    </div>
  </div>
</section>

<section class="aurelie conteneur" id="aurelie">
  <div class="aurelie-texte">
    <p class="surtitre">${c.t('accueil.aurelie.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.aurelie.titre')} <em>${c.t('accueil.aurelie.titreMot')}</em></h2>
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
</section>

<section class="tarifs fond-mousse" id="tarifs">
  <div class="conteneur tarifs-grille">
    <div class="tarifs-tete">
      <p class="surtitre">${c.t('accueil.tarifs.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.tarifs.titre')} <em>${c.t('accueil.tarifs.titreMot')}</em></h2>
    </div>
    <div class="prix-duo" data-anime="cascade">
      <p class="prix" data-prix><strong>${c.t('accueil.tarifs.p1')}</strong><span>${c.t('accueil.tarifs.p1t')}</span></p>
      <p class="prix" data-prix><strong>${c.t('accueil.tarifs.p2')}</strong><span>${c.t('accueil.tarifs.p2t')}</span></p>
    </div>
    <ul class="tarifs-notes" data-anime="cascade">
      <li>${c.t('accueil.tarifs.domicile')}</li>
      <li>${c.t('accueil.tarifs.cycle')}</li>
      <li>${c.t('accueil.tarifs.mutuelle')}</li>
    </ul>
    <p class="tarifs-lien" data-anime>${c.lien('infos-pratiques', { classe: 'bouton bouton--clair', texte: c.t('accueil.tarifs.lien') })}</p>
    <svg class="tarifs-fil" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-fx="trace" data-visuel><path d="M-10 118 C 300 124, 600 140, 760 70 C 850 30, 910 118, 840 122 C 780 124, 800 48, 900 54 C 1000 62, 1100 120, 1210 92" fill="none"/></svg>
  </div>
</section>

<section class="lieux conteneur" id="lieux">
  <div class="tete-section">
    <p class="surtitre">${c.t('accueil.lieux.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.lieux.titre')} <em>${c.t('accueil.lieux.titreMot')}</em></h2>
  </div>
  <div class="lieux-grille">
    ${carteCommunes(c)}
    <ul class="lieux-liste" data-anime="cascade">
      <li><h3>${c.t('accueil.lieux.cabinetT')}</h3><p>${c.t('accueil.lieux.cabinet')}</p><p>${c.lien('contact', { ancre: 'acces', classe: 'lien-fleche', texte: c.t('accueil.lieux.acces') })}</p></li>
      <li><h3>${c.t('accueil.lieux.domicileT')}</h3><p>${c.t('accueil.lieux.domicile')}</p><p>${ext(c, c.site.reservation, c.t('accueil.lieux.reserver'), { classe: 'lien-fleche' })}</p></li>
      <li><h3>${c.t('accueil.lieux.visioT')}</h3><p>${c.t('accueil.lieux.visio')}</p><p>${c.lien('contact', { ancre: 'question', params: 'lieu=visio', classe: 'lien-fleche', texte: c.t('commun.contact') })}</p></li>
    </ul>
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

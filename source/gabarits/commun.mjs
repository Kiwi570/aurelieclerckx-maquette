/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile, panneau de l'intro.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

/* Logo « cocon suspendu » d'Aurélie Clerckx, redessiné en traits (viewBox du fichier d'origine, 1442 × 625).
   Chaque trait porte pathLength="1" : l'intro les dessine un par un. */
export const COCON_TRAITS = {
  branche: 'M1045 12 H1325',
  attache: 'M1185 12 V158',
  toit: 'M936 334 L1186 160 L1436 334',
  cheminee: 'M1069 196 V240',
  cocon: 'M1056 262 C 1005 310, 1005 420, 1035 490 C 1075 585, 1150 612, 1187 611 C 1224 612, 1300 585, 1340 490 C 1370 420, 1370 310, 1318 262',
  courbe1: 'M1036 506 C 1110 440, 1220 372, 1366 330',
  courbe2: 'M1073 562 C 1150 515, 1262 492, 1342 502',
};
export function cocon({ classe = '', attrs = '', long = false } = {}) {
  const t = COCON_TRAITS;
  return html`<svg class="cocon-svg ${classe}" viewBox="915 -12 542 650" fill="none" stroke="currentColor" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${brut(attrs ? ' ' + attrs : '')}>
  <path class="t-branche" d="${long ? 'M-3200 12 H1325' : t.branche}" pathLength="1"/>
  <path class="t-attache" d="${t.attache}" pathLength="1"/>
  <path class="t-toit" d="${t.toit}" pathLength="1"/>
  <path class="t-cheminee" d="${t.cheminee}" pathLength="1"/>
  <path class="t-cocon" d="${t.cocon}" pathLength="1"/>
  <path class="t-courbe t-courbe1" d="${t.courbe1}" pathLength="1"/>
  <path class="t-courbe t-courbe2" d="${t.courbe2}" pathLength="1"/>
  <rect class="t-fenetre" x="1160" y="273" width="50" height="50" rx="9" fill="currentColor" stroke="none"/>
</svg>`;
}

/* Adresse e-mail coupée proprement après l'arobase sur les écrans étroits. */
export const email = (e) => { const [u, d] = String(e).split('@'); return html`${u}@${brut('<wbr>')}${d}`; };

/* Lien externe (réservation, WhatsApp, réseaux) : nouvel onglet, annoncé aux lecteurs d'écran. */
export function ext(c, href, texte, { classe = '', attrs = '' } = {}) {
  return html`<a href="${href}" target="_blank" rel="noopener"${classe ? brut(` class="${classe}"`) : ''}${brut(attrs ? ' ' + attrs : '')}>${texte}<span class="visuellement-cache"> (${c.t('commun.nouvelOnglet')})</span></a>`;
}

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="fr_BE">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}" aria-label="${c.s('commun.accueilLogo')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo.svg" alt="" width="30" height="36"><span class="entete-nom">${c.site.nom}</span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${ext(c, c.site.reservation, html`<span class="libelle-long">${c.t('commun.actionEntete')}</span><span class="libelle-court" aria-hidden="true">${c.t('commun.actionCourte')}</span>`, { classe: 'bouton entete-action' })}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-actions">${ext(c, c.site.reservation, c.t('commun.actionEntete'), { classe: 'bouton' })}
  <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  ${cocon({ classe: 'menu-cocon' })}
</div>`;
}

function pied(c) {
  const k = c.site.contact;
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <p class="pied-logo"><img src="/assets/images/logo-clair.svg" alt="" width="40" height="48"><span><strong>${c.site.nom}</strong><br>${c.t('commun.metier')}</span></p>
      <p>${c.t('commun.lieu')}</p>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.contact')}</p>
      <p>${k.adresse}</p>
      <ul>
        <li><a href="tel:${k.telephoneLien}">${k.telephone}</a></li>
        <li>${ext(c, k.whatsapp, c.t('commun.whatsapp'))}</li>
        <li><a href="mailto:${k.email}" class="email">${email(k.email)}</a></li>
      </ul>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k2) => html`<li>${c.lien(k2)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.suivre')}</p>
      <ul>
        <li>${ext(c, k.instagram, 'Instagram')}</li>
        <li>${ext(c, k.facebook, 'Facebook')}</li>
        <li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li>
      </ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.legal')}</p><p>${c.t('commun.maquette')}</p><p>${c.t('commun.copyright')}</p></div>
</footer>`;
}

function barre(c) {
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a>
  ${ext(c, c.site.reservation, c.t('commun.actionCourte'), { classe: 'bouton' })}
</div>`;
}

/* Voile : sa forme vient de donnees/site.json (formeVoile : iris) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true"><div class="voile-contenu"><img src="/assets/images/logo-clair.svg" alt="" width="48" height="58"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}" data-page="${c.page.cle}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <div class="ouverture-objet" data-ouverture-objet>${cocon({ classe: 'ouverture-cocon', long: true })}</div>
  <p class="ouverture-nom">${c.site.nom}</p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}

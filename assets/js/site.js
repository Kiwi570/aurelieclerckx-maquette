/* Effets propres à la maquette d'Aurélie Clerckx (« Le fil qui se dénoue »).
   Le socle gère l'ouverture, le voile, l'en-tête, le menu, les mesures et la bibliothèque d'effets
   (lignes, cascade, rideau, parallaxe, trace, magnétique : posés par attributs dans les pages).
   Ici : l'intro qui dessine le logo « cocon suspendu » puis s'ouvre sur l'objet de la page, et les effets du plan :
   cocon, noeuds, couture, communes, appel-cocon (accueil) ; bandeau (accompagnements) ; prix, rythme (infos) ;
   carte-contact (contact). Chaque effet porte data-effet="nom-du-plan". */
import { demarrer, versObjet, quand } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Éléments du premier écran animés à l'arrivée (accueil et pages intérieures). */
const LIGNES = '.hero .hl-in, .ouv .hl-in';
const SUITES = '.hero-sur, .hero-intro, .hero-actions, .hero-info, .ouv [data-ouv-suite]';

/* ---------- Accueil ---------- */

/* Le cocon du portrait se balance au bout de son fil quand on descend ; la photo glisse dans son cadre. */
function cocon() {
  const b = $('.cocon-balance');
  if (!b) return;
  gsap.fromTo(b, { rotate: 0, y: 0 }, { rotate: 4, y: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
  /* Au repos, le cocon se balance doucement au bout de son fil (après l'ouverture, arrêté hors de l'écran). */
  const objet = $('.hero-cocon');
  quand('pret', () => {
    const balance = gsap.fromTo(objet, { rotate: -1.1 }, { rotate: 1.1, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1, transformOrigin: '50% -70%' });
    ST.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? balance.resume() : balance.pause()) });
  });
  const img = $('.cocon-photo img');
  if (img) gsap.fromTo(img, { scale: 1.12, yPercent: -3 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* Les quatre phrases : la boucle de chaque nœud se retire pendant que le fil se tend. */
function noeuds() {
  $$('.phrase').forEach((li) => {
    const boucle = $('.noeud-boucle', li), droit = $('.noeud-droit', li), q = $('blockquote', li);
    const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 88%', end: 'top 42%', scrub: 0.6 } });
    tl.fromTo(boucle, { strokeDashoffset: 0 }, { strokeDashoffset: -1, ease: 'none' }, 0)
      .fromTo(droit, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none' }, 0.15)
      .fromTo(q, { x: 28 }, { x: 0, ease: 'power1.out' }, 0);
  });
}

/* Les quatre temps : le fil se coud au défilement, chaque numéro s'allume quand le fil l'atteint.
   Positions gardées au recalcul, jamais mesurées pendant le défilement. */
function couture() {
  const bloc = $('.etapes');
  if (!bloc) return;
  const etapes = $$('.etape', bloc);
  let seuils = [];
  const mesurer = () => {
    const h = bloc.offsetHeight || 1;
    seuils = etapes.map((li) => (li.offsetTop + 20) / h);
  };
  const marquer = (p) => etapes.forEach((li, i) => {
    const cousu = p >= seuils[i] - 0.02;
    if (cousu !== li.classList.contains('cousu')) {
      li.classList.toggle('cousu', cousu);
      if (cousu) gsap.fromTo($('.etape-num', li), { scale: 0.7 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', overwrite: true });
    }
  });
  mesurer();
  gsap.fromTo(bloc, { '--couture': 0 }, {
    '--couture': 1, ease: 'none',
    scrollTrigger: { trigger: bloc, start: 'top 72%', end: 'bottom 62%', scrub: 0.5, onRefresh: (s) => { mesurer(); marquer(s.progress); }, onUpdate: (s) => marquer(s.progress) },
  });
}

/* La carte des communes : la zone se trace, les communes s'allument une à une, l'anneau du cabinet bat trois fois. */
function communes() {
  const fig = $('.communes');
  if (!fig) return;
  const zone = $('.communes-zone', fig), points = $$('.commune circle:not(.commune-anneau)', fig), noms = $$('.commune-nom', fig), anneau = $('.commune-anneau', fig);
  gsap.set([...points, anneau].filter(Boolean), { transformOrigin: '50% 50%' });
  const tl = gsap.timeline({ paused: true });
  tl.fromTo(zone, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' }, 0)
    .fromTo(points, { scale: 0 }, { scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(3)' }, 0.3)
    .fromTo(noms, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.12 }, 0.4);
  if (anneau) tl.fromTo(anneau, { scale: 1, opacity: 1 }, { scale: 1.9, opacity: 0, duration: 1.1, repeat: 2, ease: 'power1.out' }, 1.2).set(anneau, { scale: 1, opacity: 1 });
  ST.create({ trigger: fig, start: 'top 78%', once: true, onEnter: () => tl.play() });
  /* La carte glisse un peu au défilement : l'effet se voit aussi quand on la parcourt. */
  gsap.fromTo($('.communes-carte', fig), { y: 24 }, { y: -12, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
}

/* L'appel final : le fil referme un cocon autour du bouton de réservation. */
function appelCocon() {
  const fil = $('.appel-fil path');
  if (!fil) return;
  gsap.fromTo(fil, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.appel-actions', start: 'top 92%', end: 'top 55%', scrub: 0.6 } });
}

/* ---------- Pages intérieures ---------- */

/* Accompagnements : le bandeau s'ouvre depuis une fente, puis la photo se resserre au défilement. */
function bandeau() {
  const fig = $('[data-effet="bandeau"]');
  if (!fig) return;
  const img = $('img', fig);
  if (img) gsap.fromTo(img, { scale: 1.14 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: fig, start: 'top 80%', end: 'bottom top', scrub: 0.6 } });
}
function ouvrirBandeau(tl, t) {
  const fig = $('[data-effet="bandeau"]');
  if (!fig) return;
  tl.fromTo(fig, { clipPath: 'inset(42% 0% 42% 0% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.0, ease: 'power3.inOut' }, t);
}

/* Infos : les prix montent de leur ligne, un fil les souligne ; ils glissent doucement au défilement. */
function prix() {
  const bloc = $('[data-effet="prix"]');
  if (!bloc) return;
  gsap.fromTo(bloc, { y: 0 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.ouv', start: 'top top', end: 'bottom top', scrub: 0.6 } });
}
function ouvrirPrix(tl, t) {
  const fil = $('.prix-fil path');
  if (fil) tl.fromTo(fil, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, t + 0.2);
}

/* Infos : le rythme des séances, des nœuds rapprochés puis espacés, posés au défilement. */
function rythme() {
  const fig = $('[data-effet="rythme"]');
  if (!fig) return;
  const fil = $('.rythme-fil', fig), noeudsR = $$('.rythme-noeud', fig);
  gsap.set(noeudsR, { transformOrigin: '50% 50%' });
  const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 82%', end: 'bottom 55%', scrub: 0.6 } });
  tl.fromTo(fil, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
    .fromTo(noeudsR, { scale: 0 }, { scale: 1, ease: 'back.out(2)', duration: 0.12, stagger: 0.1 }, 0.05);
}

/* Contact : la photo plein cadre se resserre et la carte des trois façons de réserver monte au défilement. */
function carteContact() {
  const carte = $('[data-effet="carte-contact"]');
  if (!carte) return;
  const img = $('.contact-fond img');
  if (img) gsap.fromTo(img, { scale: 1.06, yPercent: 0 }, { scale: 1.06, yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.ouv', start: 'top top', end: 'bottom top', scrub: 0.6 } });
  gsap.fromTo(carte, { y: 0 }, { y: -36, ease: 'none', scrollTrigger: { trigger: '.ouv', start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

/* ---------- Ouverture ---------- */

/* Animation du premier écran, commune à l'intro et à l'arrivée par le voile. */
function premierEcran(tl, t) {
  const lignes = $$(LIGNES), suites = $$(SUITES);
  if (lignes.length) tl.fromTo(lignes, { y: 0, yPercent: 135 }, { y: 0, yPercent: 0, duration: 0.75, stagger: 0.09, ease: 'power3.out' }, t);
  if (suites.length) tl.fromTo(suites, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power2.out' }, t + 0.1);
  ouvrirBandeau(tl, t - 0.2);
  ouvrirPrix(tl, t);
  return tl;
}

demarrer({
  preparer() {
    if (!gsap || !ST) return;
    ST.create({ start: 12, end: 'max', onToggle: (s) => html.classList.toggle('defile', s.isActive) });
    [cocon, noeuds, couture, communes, appelCocon, bandeau, prix, rythme, carteContact].forEach((f) => {
      try { f(); } catch (err) { console.error('[site]', f.name, err); }
    });
  },
  /* Intro (2,6 s) : sur le fond mousse, le fil se tend, descend et dessine le cocon-maison du logo trait par trait ;
     le nom apparaît ; puis le cocon glisse jusqu'à l'objet d'ouverture de la page et l'écran s'ouvre depuis lui. */
  jouer() {
    if (!gsap) return null;
    const P = '.ouverture-cocon';
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
    tl.fromTo(`${P} .t-branche`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 0)
      .fromTo(`${P} .t-attache`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.2, ease: 'none' }, 0.42)
      .fromTo(`${P} .t-toit`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.34 }, 0.56)
      .fromTo(`${P} .t-cheminee`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.12 }, 0.74)
      .fromTo(`${P} .t-cocon`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5 }, 0.68)
      .fromTo(`${P} .t-courbe`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.28, stagger: 0.08 }, 0.96)
      .fromTo(`${P} .t-fenetre`, { scale: 0 }, { scale: 1, duration: 0.25, ease: 'back.out(3)' }, 1.02)
      .fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, ease: 'power2.out' }, 0.3)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.2 }, 1.26)
      .to(`${P} .t-courbe, ${P} .t-fenetre, ${P} .t-branche`, { opacity: 0, duration: 0.25 }, 1.28);
    versObjet(tl, { a: 1.3, duree: 0.5, ouverture: 0.72, echelleMin: 0.4, echelleMax: 3 });
    premierEcran(tl, 1.8);
    return tl;
  },
  /* État final (retour arrière, secours) : tout est en place, sans animation. */
  etatFinal() {
    if (!gsap) return;
    if ($$(LIGNES).length) gsap.set($$(LIGNES), { y: 0, yPercent: 0 });
    if ($$(SUITES).length) gsap.set($$(SUITES), { opacity: 1, y: 0 });
    const fig = $('[data-effet="bandeau"]');
    if (fig) gsap.set(fig, { clipPath: 'inset(0% 0% 0% 0% round 24px)' });
    const fil = $('.prix-fil path');
    if (fil) gsap.set(fil, { strokeDashoffset: 0 });
  },
  /* Arrivée par un lien interne : le premier écran se compose pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    premierEcran(gsap.timeline({ delay: 0.12 }), 0);
  },
});

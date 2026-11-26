/* Effets propres à la maquette d'Aurélie Clerckx (« Le fil qui se dénoue »).
   Le socle gère l'ouverture, le voile, l'en-tête, le menu, les mesures et la bibliothèque d'effets
   (lignes, cascade, rideau, parallaxe, trace, magnétique : posés par attributs dans les pages).
   Ici : l'intro qui dessine le logo « cocon suspendu » puis s'ouvre sur l'objet de la page, et les effets du plan :
   cocon, noeuds, couture, communes, appel-cocon (accueil) ; bandeau (accompagnements) ; prix, rythme (infos) ;
   carte-contact (contact). Chaque effet porte data-effet="nom-du-plan". */
import { demarrer, versObjet, quand } from './socle/index.js?v=2';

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
  /* Au repos, le cocon se balance doucement au bout de son fil ; on peut aussi le pousser (souris ou doigt).
     Tout démarre après l'ouverture : la position de l'objet d'ouverture n'est jamais faussée. */
  const objet = $('.hero-cocon');
  quand('pret', () => pousserCocon(objet));
  const img = $('.cocon-photo img');
  if (img) gsap.fromTo(img, { scale: 1.12, yPercent: -3 }, { scale: 1.12, yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
}

function pousserCocon(objet) {
  let repos = null, visible = true;
  const ORIGINE = '50% -70%';
  gsap.set(objet, { transformOrigin: ORIGINE });
  const auRepos = () => {
    if (repos) repos.kill();
    repos = gsap.timeline({ repeat: -1 })
      .to(objet, { rotate: 1.1, duration: 1.7, ease: 'sine.inOut' })
      .to(objet, { rotate: -1.1, duration: 3.4, ease: 'sine.inOut' })
      .to(objet, { rotate: 0, duration: 1.7, ease: 'sine.inOut' });
    if (!visible) repos.pause();
  };
  auRepos();
  ST.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: (st) => { visible = st.isActive; if (repos) (visible ? repos.resume() : repos.pause()); } });
  const relacher = (elan = 0) => {
    const tl = gsap.timeline({ onComplete: auRepos });
    if (elan) tl.to(objet, { rotate: elan, duration: 0.28, ease: 'power2.out' });
    tl.to(objet, { rotate: 0, duration: 2, ease: 'elastic.out(1, 0.22)' });
  };
  let x0 = 0, a0 = 0, bouge = 0, actif = false;
  objet.addEventListener('dragstart', (e) => e.preventDefault());
  objet.classList.add('poussable');
  objet.addEventListener('pointerdown', (e) => {
    actif = true; bouge = 0; x0 = e.clientX; a0 = gsap.getProperty(objet, 'rotate') || 0;
    if (repos) repos.kill(); gsap.killTweensOf(objet);
    objet.setPointerCapture && objet.setPointerCapture(e.pointerId);
    objet.classList.add('tenu');
  });
  objet.addEventListener('pointermove', (e) => {
    if (!actif) return;
    const dx = e.clientX - x0; bouge = Math.max(bouge, Math.abs(dx));
    gsap.set(objet, { rotate: Math.max(-12, Math.min(12, a0 + dx * 0.09)) });
  });
  const fin = () => {
    if (!actif) return; actif = false; objet.classList.remove('tenu');
    if (bouge < 5) relacher(Math.random() < 0.5 ? -9 : 9); else relacher();
  };
  objet.addEventListener('pointerup', fin);
  objet.addEventListener('pointercancel', fin);
}

/* Les quatre phrases : chaque nœud se noue en arrivant ; au toucher, il se dénoue et révèle l'accompagnement qui y répond. */
function noeuds() {
  $$('.phrase').forEach((li) => {
    const svg = $('.noeud', li), boucle = $('.noeud-boucle', li), droit = $('.noeud-droit', li);
    const bouton = $('.phrase-bouton', li), reponse = $('.phrase-reponse', li);
    /* Au défilement : le fil arrive et se resserre (le nœud se dessine). */
    gsap.fromTo(svg, { x: -36, rotate: -6 }, { x: 0, rotate: 0, ease: 'none', scrollTrigger: { trigger: li, start: 'top 92%', end: 'top 50%', scrub: 0.6 } });
    bouton.addEventListener('click', () => {
      const ouvrir = !li.classList.contains('ouverte');
      li.classList.toggle('ouverte', ouvrir);
      bouton.setAttribute('aria-expanded', String(ouvrir));
      gsap.to(boucle, { strokeDashoffset: ouvrir ? -1 : 0, duration: 0.7, ease: 'power2.inOut', overwrite: true });
      gsap.to(droit, { strokeDashoffset: ouvrir ? 0 : 1, duration: 0.7, ease: 'power2.inOut', delay: ouvrir ? 0.15 : 0, overwrite: true });
      if (ouvrir) gsap.fromTo(reponse, { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.45, ease: 'power2.out', clearProps: 'height' });
      ST.refresh();
    });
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

/* La carte des communes qui répond : une pastille choisie allume son point et dit les conditions de déplacement. */
function communesChoix() {
  const bloc = $('[data-communes-choix]');
  if (!bloc) return;
  const fig = bloc.closest('.communes'), info = $('[data-communes-info]', bloc);
  $$('.commune-bouton', bloc).forEach((b) => b.addEventListener('click', () => {
    $$('.commune-bouton', bloc).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    info.textContent = b.dataset.texte;
    $$('.commune', fig).forEach((g) => g.classList.toggle('active', g.dataset.commune === b.dataset.commune));
    const point = $$('.commune', fig).find((g) => g.dataset.commune === b.dataset.commune);
    if (point) gsap.fromTo($('circle', point), { scale: 1.9 }, { scale: 1, duration: 0.6, ease: 'back.out(3)', transformOrigin: '50% 50%' });
  }));
}

/* Trouver ma formule : trois choix, la séance s'affiche avec sa durée et son prix (vraies données du site). */
function formule() {
  const form = $('[data-effet="formule"]');
  if (!form) return;
  const D = JSON.parse($('[data-formule-donnees]', form).textContent);
  const Q = { moi: 'individuel', couple: 'couple', famille: 'famille' };
  const el = (n) => $(`[data-formule-${n}]`, form);
  const nom = el('nom'), prix = el('prix'), duree = el('duree'), lieu = el('lieu'), note = el('note');
  const reserver = el('reserver'), convenir = el('convenir'), question = el('question');
  const val = (n) => (form.querySelector(`input[name="formule-${n}"]:checked`) || {}).value;
  const maj = (anime) => {
    const id = Q[val('q1')], ou = val('q2'), quand = val('q3'), f = D.formules[id];
    const base = parseInt(f.prix, 10), total = base + (ou === 'domicile' && quand === 'soir' ? D.supplement : 0);
    nom.textContent = f.titre; duree.textContent = f.duree; prix.textContent = `${total}\u00a0€`;
    lieu.textContent = D.lieux[ou];
    note.textContent = ou === 'cabinet' ? D.notes.cabinet : ou === 'visio' ? D.notes.visio : quand === 'soir' ? D.notes.domicileSoir : D.notes.domicileJour;
    reserver.hidden = ou === 'visio'; convenir.hidden = ou !== 'visio';
    const params = `formule=${id}&lieu=${ou}`;
    [question, convenir].forEach((a) => { a.href = a.href.replace(/\?[^#]*/, '?' + params); });
    if (anime) gsap.fromTo([nom, prix], { y: 10, opacity: 0.2 }, { y: 0, opacity: 1, duration: 0.35, stagger: 0.06, ease: 'power2.out', overwrite: true });
  };
  form.addEventListener('change', () => maj(true));
  maj(false);
  const fil = $('.formule-fil path', form);
  if (fil) gsap.fromTo(fil, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: form, start: 'top 90%', end: 'top 45%', scrub: 0.6 } });
}

/* Accompagnements : le sélecteur Seul · À deux · En famille (les liens directs #individuel, #couple, #famille restent valables). */
function onglets() {
  const zone = $('[data-onglets]');
  if (!zone) return;
  const tabs = $$('[role="tab"]', zone), panneaux = $$('[data-onglet-panneau]', zone);
  const choisir = (id, { anime = true, focus = false } = {}) => {
    const tab = tabs.find((t) => t.getAttribute('aria-controls') === id) || tabs[0];
    tabs.forEach((t) => { const oui = t === tab; t.setAttribute('aria-selected', String(oui)); t.tabIndex = oui ? 0 : -1; });
    panneaux.forEach((p) => p.classList.toggle('actif', p.id === tab.getAttribute('aria-controls')));
    if (focus) tab.focus();
    const p = panneaux.find((x) => x.classList.contains('actif'));
    if (anime && p) gsap.fromTo(p, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'opacity,transform' });
    ST.refresh();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', (e) => { e.preventDefault(); choisir(t.getAttribute('aria-controls')); history.replaceState(null, '', '#' + t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return; e.preventDefault();
      const n = tabs[(i + d + tabs.length) % tabs.length];
      choisir(n.getAttribute('aria-controls'), { focus: true }); history.replaceState(null, '', '#' + n.getAttribute('aria-controls'));
    });
  });
  const depuisAdresse = () => { const id = location.hash.slice(1); if (panneaux.some((p) => p.id === id)) choisir(id, { anime: false }); };
  choisir((panneaux.find((p) => p.id === location.hash.slice(1)) || panneaux[0]).id, { anime: false });
  window.addEventListener('hashchange', depuisAdresse);
}

/* Le retour au clic sur « Réserver » : le fil referme un cocon autour du bouton, dès qu'on appuie. */
function anneauRetour() {
  let svg = null;
  const jouer = (a) => {
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'anneau-retour'); svg.setAttribute('viewBox', '0 0 320 120'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = '<path d="M160 6 C 260 4, 316 30, 314 62 C 312 98, 240 116, 160 114 C 76 112, 6 96, 6 60 C 6 24, 70 8, 172 10" pathLength="1"/>';
      document.body.appendChild(svg);
    }
    const r = a.getBoundingClientRect();
    Object.assign(svg.style, { left: `${r.left - 16}px`, top: `${r.top - 12}px`, width: `${r.width + 32}px`, height: `${r.height + 24}px` });
    svg.classList.toggle('sur-sombre', !!a.closest('.fond-mousse, .pied'));
    gsap.killTweensOf([svg, svg.firstChild]);
    gsap.set(svg, { opacity: 1 });
    gsap.fromTo(svg.firstChild, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' });
    gsap.to(svg, { opacity: 0, duration: 0.4, delay: 0.7 });
  };
  document.addEventListener('pointerdown', (e) => { const a = e.target.closest && e.target.closest('a[href*="mobminder"]'); if (a) jouer(a); });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; const a = document.activeElement && document.activeElement.closest('a[href*="mobminder"]'); if (a) jouer(a); });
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
    [cocon, noeuds, couture, communes, communesChoix, formule, onglets, anneauRetour, appelCocon, bandeau, prix, rythme, carteContact].forEach((f) => {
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

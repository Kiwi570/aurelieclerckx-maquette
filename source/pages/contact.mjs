/* Rendez-vous et contact : ouverture « photo plein cadre et carte » (les trois façons de réserver),
   question avant de réserver (formulaire simulé, prérempli par ?formule= et ?lieu=), accès et zone à domicile, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { ext, email } from '../gabarits/commun.mjs';
import { carteCommunes, appelPage } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1200.webp' };

const choix = (c, nom, options) => html`<div class="choix" role="radiogroup" aria-labelledby="l-${nom}">
  ${options.map(([v, cle], i) => html`<label class="choix-pastille"><input type="radio" name="${nom}" value="${v}"${i === options.length - 1 ? html` checked` : ''}><span>${c.t(cle)}</span></label>`)}
</div>`;

export default (c) => {
  const k = c.site.contact;
  return html`
<section class="ouv ouv--contact" id="debut">
  ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.ouverture.alt'), cadrage: '62% 50%', cadrageMobile: '60% 60%', priorite: true, classe: 'contact-fond', sizes: '100vw' })}
  <div class="conteneur ouv-contact-grille">
    <div class="contact-carte" data-effet="carte-contact" data-iris-centre>
      <p class="surtitre" data-ouv-suite>${c.t('contact.ouverture.surtitre')}</p>
      <h1 class="ouv-titre"><span class="hl"><span class="hl-in">${c.t('contact.ouverture.titre')}</span></span> <span class="hl"><em class="hl-in">${c.t('contact.ouverture.titreMot')}</em></span></h1>
      <p class="ouv-texte masque-ecran-bas" data-ouv-suite>${c.t('contact.ouverture.texte')}</p>
      <ul class="voies" data-ouv-suite>
        <li><h2>${c.t('contact.ouverture.enLigneT')}</h2><p class="masque-ecran-tres-bas">${c.t('contact.ouverture.enLigne')}</p>${ext(c, c.site.reservation, c.t('accueil.appel.reserver'), { classe: 'bouton', attrs: 'data-action-principale data-survol="magnetique"' })}</li>
        <li><h2>${c.t('contact.ouverture.telT')}</h2><p><a class="voie-tel" href="tel:${k.telephoneLien}" data-info-cle>${k.telephone}</a></p>${ext(c, k.whatsapp, c.t('commun.whatsapp'), { classe: 'lien-fleche' })}</li>
        <li><h2>${c.t('contact.ouverture.emailT')}</h2><p><a href="mailto:${k.email}" class="email">${email(k.email)}</a></p></li>
      </ul>
    </div>
  </div>
</section>

<section class="question conteneur" id="question">
  <div class="question-tete">
    <h2 data-anime="lignes">${c.t('contact.question.titre')} <em>${c.t('contact.question.titreMot')}</em></h2>
    <p data-anime>${c.t('contact.question.texte')}</p>
    <svg class="question-fil" viewBox="0 0 220 260" aria-hidden="true" focusable="false" data-fx="trace" data-visuel><path d="M10 10 C 120 20, 200 60, 150 120 C 110 168, 40 140, 70 100 C 96 66, 170 110, 160 170 C 150 220, 100 240, 60 250" fill="none"/></svg>
  </div>
  <form data-formulaire class="formulaire" action="#" novalidate data-anime>
    <div class="champs-duo">
      <div class="champ"><label for="f-nom">${c.t('contact.question.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-email">${c.t('contact.question.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="champ"><label for="f-tel">${c.t('contact.question.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel"></div>
    <div class="champ"><p class="champ-titre" id="l-formule">${c.t('contact.question.formule')}</p>
      ${choix(c, 'formule', [['individuel', 'contact.question.fIndividuel'], ['couple', 'contact.question.fCouple'], ['famille', 'contact.question.fFamille'], ['ateliers', 'contact.question.fAteliers'], ['indecis', 'contact.question.fSaisPas']])}</div>
    <div class="champ"><p class="champ-titre" id="l-lieu">${c.t('contact.question.lieu')}</p>
      ${choix(c, 'lieu', [['cabinet', 'contact.question.lCabinet'], ['domicile', 'contact.question.lDomicile'], ['visio', 'contact.question.lVisio'], ['indifferent', 'contact.question.lSaisPas']])}</div>
    <div class="champ"><label for="f-message">${c.t('contact.question.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${c.t('contact.question.donnees')}</p>
    <button type="submit" class="bouton">${c.t('contact.question.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>

<section class="acces" id="acces">
  <div class="conteneur acces-grille">
    <div class="acces-texte">
      <h2 data-anime="lignes">${c.t('contact.acces.titre')} <em>${c.t('contact.acces.titreMot')}</em></h2>
      <p data-anime>${c.t('contact.acces.texte')}</p>
      <p class="acces-adresse" data-anime>${k.adresse}</p>
      <p data-anime>${ext(c, k.carte, c.t('contact.acces.carte'), { classe: 'lien-fleche' })}</p>
      <dl class="acces-infos" data-anime="cascade">
        <div><dt>${c.t('contact.acces.horairesT')}</dt><dd>${c.t('contact.acces.horaires')}</dd></div>
        <div><dt>${c.t('contact.acces.domicileT')}</dt><dd>${c.t('contact.acces.domicile')}</dd></div>
        <div><dt>${c.t('contact.acces.annulationT')}</dt><dd>${c.t('contact.acces.annulation')}</dd></div>
      </dl>
    </div>
    ${carteCommunes(c)}
  </div>
</section>

${appelPage(c, { titre: 'accueil.appel.titre', mot: 'accueil.appel.titreMot', texte: 'accueil.appel.texte', id: 'fin' })}
`;
};

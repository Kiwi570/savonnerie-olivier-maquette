/* Contact et points de vente : ouverture plein cadre (ruelle du hameau), formulaire simulé prérempli par l'adresse
   (?sujet=rdv), coordonnées, points de vente avec liens vers Plans, appel final sans second formulaire. */
import { html } from '../../outils/gabarit.mjs';
import { appel, points } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

export default (c) => html`
<section class="ouverture-contact" id="debut">
  ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.alt'), cadrage: '65% 50%', cadrageMobile: '62% 50%', priorite: true, classe: 'ouverture-fond', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur ouverture-contact-carte" data-anime="gsap">
    <p class="surtitre">${c.t('contact.sur')}</p>
    <h1 class="titre-xl">${c.tb('contact.titre')}</h1>
    <p class="chapo masque-ecran-tres-bas">${c.t('contact.texte')}</p>
    <p class="actions"><a class="bouton" href="#ecrire" data-action-principale>${c.t('contact.action')}</a></p>
    <p class="info-cle" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.t('contact.info')}</p>
  </div>
</section>

<section class="section ecrire" id="ecrire">
  <div class="conteneur ecrire-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('contact.ecrireSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('contact.ecrireTitre')}</h2>
      <dl class="coordonnees" data-anime="cascade">
        <div><dt>${c.t('contact.adresseT')}</dt><dd>${c.site.contact.adresse}<br><small>${c.t('commun.rdv')}</small></dd></div>
        <div><dt>${c.t('contact.telT')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div><dt>${c.t('contact.emailT')}</dt><dd><span class="selectionnable">${c.site.contact.email}</span></dd></div>
      </dl>
    </div>
    <form data-formulaire class="formulaire carte-blanche" action="#" novalidate data-anime>
      <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="champ"><label for="f-sujet">${c.t('contact.sujet')}</label>
        <select id="f-sujet" name="sujet">
          <option value="question">${c.t('contact.sujetQuestion')}</option>
          <option value="commande">${c.t('contact.sujetCommande')}</option>
          <option value="rdv">${c.t('contact.sujetRdv')}</option>
          <option value="autre">${c.t('contact.sujetAutre')}</option>
        </select></div>
      <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

${points(c, { titre: c.tb('contact.pointsTitre'), sur: c.t('contact.pointsSur'), texte: c.t('contact.pointsTexte'), id: 'points', plan: true })}

${appel(c, { ecrire: false })}
`;

/* Page introuvable : la bulle de savon sur le schiste, retour à l'accueil et à la boutique. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouverture-contact introuvable" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), cadrage: '72% 50%', cadrageMobile: '70% 50%', priorite: true, classe: 'ouverture-fond', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="conteneur ouverture-contact-carte" data-anime="gsap">
    <h1 class="titre-xl">${c.tb('introuvable.titre')}</h1>
    <p class="chapo">${c.t('introuvable.texte')}</p>
    <p class="actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('introuvable.boutique') })}</p>
    <p class="info-cle" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.site.contact.telephone}</p>
  </div>
</section>
`;

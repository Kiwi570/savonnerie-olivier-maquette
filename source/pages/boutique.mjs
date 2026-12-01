/* Boutique (page de catégorie) : ouverture en titre et compteurs par rayon, catalogue filtrable par rayon,
   recherche et tri (module catalogue-filtres-flip), ajout au panier (panier-en-tiroir, envol-vers-le-panier). */
import { html } from '../../outils/gabarit.mjs';
import { carte, fiches } from '../gabarits/produits.mjs';
import { appel, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'boutique', fichier: 'boutique', imagePartage: 'savon-citrons-900.webp' };

const RAYONS = ['savons', 'soin', 'porte-savons', 'bougies', 'coffrets'];

export default (c) => {
  const P = c.donnees.produits;
  const compte = (r) => P.filter((p) => p.rayon === r).length;
  return html`
<section class="ouverture-boutique" id="debut">
  <div class="conteneur ouverture-boutique-grille">
    <div>
      <p class="surtitre" data-anime="gsap">${c.t('boutique.sur')}</p>
      <h1 class="titre-xl" data-anime="gsap">${c.tb('boutique.titre')}</h1>
      <p class="chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('boutique.texte')}</p>
      <p class="actions" data-anime="gsap"><a class="bouton" href="#catalogue" data-action-principale>${c.t('boutique.rayons')}</a><span class="info-cle" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.t('boutique.info')}</span></p>
    </div>
    <div class="ouverture-boutique-visuel">
      ${c.media({ nom: 'savon-citrons', alt: alt(c, 'savon-citrons'), cadrage: '50% 45%', priorite: true, classe: 'cadre-savon', sizes: '(max-width: 760px) 60vw, 30vw', attrs: 'data-iris-centre' })}
      <ul class="rayons-compte" data-anime="cascade">${RAYONS.map((r) => html`<li><a href="?rayon=${r}#catalogue" data-sans-transition data-rayon-lien="${r}"><strong>${compte(r)}</strong> ${c.t('boutique.' + r)}</a></li>`)}</ul>
    </div>
  </div>
</section>

<section class="section catalogue cff" id="catalogue" data-module="catalogue-filtres-flip">
  <h2 class="conteneur titre-m catalogue-titre" data-anime="lignes">${c.tb('boutique.catalogueTitre')}</h2>
  <div class="conteneur catalogue-barre">
    <div class="cff__groupe filtres" role="group" aria-label="${c.s('boutique.filtres')}" data-filtre-groupe="rayon">
      <button type="button" data-valeur="tout" aria-pressed="true">${c.t('boutique.tout')}</button>
      ${RAYONS.map((r) => html`<button type="button" data-valeur="${r}" aria-pressed="false">${c.t('boutique.' + r)}</button>`)}
    </div>
    <div class="catalogue-outils">
      <label class="recherche"><span>${c.t('boutique.recherche')}</span><input type="search" data-recherche placeholder="${c.s('boutique.recherchePlaceholder')}" autocomplete="off"></label>
      <label class="tri"><span>${c.t('boutique.tri')}</span><select data-tri><option value="ordre">${c.t('boutique.triOrdre')}</option><option value="prix-asc">${c.t('boutique.triPrixAsc')}</option><option value="prix-desc">${c.t('boutique.triPrixDesc')}</option></select></label>
      <p class="catalogue-compte" aria-live="polite"><b data-compte>${P.length}</b> <span data-compte-mot>${c.t('boutique.articles')}</span></p>
    </div>
  </div>
  <div class="conteneur grille-produits grille-produits--catalogue" data-grille data-anime="cascade" role="list" aria-label="${c.s('boutique.region')}">
    ${P.map((p, i) => carte(c, p, { classe: 'cff__fiche', attrs: `role="listitem" id="${p.cle}" data-ordre="${i}"` }))}
    <p class="cff__vide catalogue-vide" data-vide hidden>${c.t('boutique.vide')} <button type="button" class="lien" data-reinit>${c.t('boutique.reinit')}</button></p>
  </div>
  <p class="conteneur catalogue-note" data-anime>${c.t('boutique.note')} <a href="https://www.etsy.com/shop/SavonneriedeLOlivier" target="_blank" rel="noopener" aria-label="${c.s('boutique.etsy')} (${c.s('commun.nouvelOnglet')})">${c.t('boutique.etsy')}</a></p>
</section>

${appel(c)}

${fiches(c, P)}
`;
};

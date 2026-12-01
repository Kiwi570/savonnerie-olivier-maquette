/* Les savons et la fabrication : ouverture en grand titre puis bandeau photo (Le Cévenol), la méthode en trois points,
   les ingrédients (effet propre « ingredients »), les savons photographiés à l'atelier (galerie horizontale au doigt),
   le film, l'appel final. */
import { html } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/produits.mjs';
import { appel, ingredients, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'savons', fichier: 'savons', imagePartage: 'savon-cevenol-1280.webp' };

const ATELIER = [
  ['savon-apaisant', 'apaisant'], ['savon-oranges', 'vitamine'], ['savon-pain-epice', 'epice'],
  ['savons-fleurs', 'muret'], ['savon-cremeux', 'cremeux'], ['savon-citrons', null], ['savons-rangee', null],
];

export default (c) => {
  const savons = c.donnees.produits.filter((p) => p.rayon === 'savons');
  return html`
<section class="ouverture-savons" id="debut">
  <div class="conteneur ouverture-savons-tete">
    <p class="surtitre" data-anime="gsap">${c.t('savons.sur')}</p>
    <h1 class="titre-xl titre-large" data-anime="gsap">${c.tb('savons.titre')}</h1>
    <div class="ouverture-savons-pied" data-anime="gsap">
      <p class="chapo masque-ecran-tres-bas">${c.t('savons.texte')}</p>
      <p class="actions">${c.lien('boutique', { params: 'rayon=savons', ancre: 'catalogue', classe: 'bouton', texte: c.t('savons.action'), attrs: 'data-action-principale' })}<span class="info-cle" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.t('savons.info')}</span></p>
    </div>
  </div>
  <div class="ouverture-savons-bandeau">
    ${c.media({ nom: 'savon-cevenol', alt: c.s('savons.alt'), cadrage: '55% 50%', cadrageMobile: '50% 50%', priorite: true, classe: 'bandeau-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="bandeau-savon"' })}
  </div>
</section>

<section class="section methode-points" id="methode">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('savons.methodeSur')}</p>
    <h2 class="titre-l" data-anime="lignes">${c.tb('savons.methodeTitre')}</h2>
    <ol class="trois-points" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li><span class="trois-num" aria-hidden="true">${i}</span><h3 class="titre-s">${c.t(`savons.m${i}t`)}</h3><p>${c.t(`savons.m${i}`)}</p></li>`)}
    </ol>
    <svg class="trait-fil" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M2 20 C 200 4, 400 36, 600 20 S 1000 4, 1198 20"/></svg>
  </div>
</section>

${ingredients(c, { titre: c.tb('savons.ingredientsTitre'), sur: c.t('savons.ingredientsSur'), texte: c.t('savons.ingredientsTexte'), id: 'ingredients' })}

<section class="section savons-boutique" id="gamme">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.gamme.sur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('accueil.gamme.titre')}</h2>
    </div>
    <p class="tete-section-texte" data-anime>${c.t('accueil.gamme.texte')}</p>
  </div>
  <div class="conteneur gamme-pain">
    <span class="gamme-fil" aria-hidden="true" data-effet="fil-a-couper"></span>
    <div class="grille-produits grille-produits--6" role="list" aria-label="${c.s('accueil.gamme.region')}">${savons.map((p) => carte(c, p, { attrs: 'role="listitem"' }))}</div>
  </div>
</section>

<section class="section atelier-savons" id="atelier">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre" data-anime>${c.t('savons.atelierSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('savons.atelierTitre')}</h2>
    </div>
    <p class="tete-section-texte" data-anime>${c.t('savons.atelierTexte')}</p>
  </div>
  <div class="rangee-photos" tabindex="0" role="region" aria-label="${c.s('savons.region')}"><ul class="rangee-liste" data-anime="cascade">
    ${ATELIER.map(([nom, k]) => html`<li class="rangee-item">${c.media({ nom, alt: alt(c, nom), classe: 'rangee-media', sizes: '(max-width: 760px) 75vw, 26vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}${k ? html`<p class="rangee-legende"><strong>${c.t('savons.' + k)}</strong> ${c.t('savons.' + k + 'T')}</p>` : ''}</li>`)}
  </ul></div>
</section>

<section class="section film film--page" id="film">
  <div class="conteneur film">
    ${c.media({ nom: 'savon-pain-epice', alt: c.s('accueil.film.alt'), cadrage: '50% 55%', classe: 'film-affiche', sizes: '(max-width: 760px) 92vw, 60vw', attrs: 'data-fx="zoom"' })}
    <div class="film-texte">
      <p class="surtitre surtitre--miel">${c.t('accueil.film.sur')}</p>
      <h2 class="titre-m">${c.tb('accueil.film.titre')}</h2>
      <p>${c.t('accueil.film.texte')}</p>
      <a class="bouton bouton--miel film-bouton" href="https://www.youtube.com/watch?v=xDCNFa3KKho" target="_blank" rel="noopener" aria-label="${c.s('accueil.film.voir')} (${c.s('commun.nouvelOnglet')})"><span class="lecture-icone" aria-hidden="true"></span>${c.t('accueil.film.voir')}</a>
    </div>
  </div>
</section>

${appel(c)}
`;
};

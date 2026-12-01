/* Accueil : ouverture (savons sur le schiste dans un cadre en pain de savon), Noël au Hameau, la gamme,
   saponifié à froid et ingrédients, rail « Autour du savon » (porte-savons et bougies), l atelier et les points de vente,
   où me trouver, appel final et lettre d'information. Effets propres : fil-a-couper, bulles, ingredients, flamme. */
import { html } from '../../outils/gabarit.mjs';
import { carte, fiches } from '../gabarits/produits.mjs';
import { appel, ingredients, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-schiste-1280.webp' };

export default (c) => {
  const P = c.donnees.produits;
  const savons = P.filter((p) => p.rayon === 'savons' && p.accueil);
  const plats = P.filter((p) => p.rayon === 'porte-savons' && p.accueil);
  const bougies = P.filter((p) => p.rayon === 'bougies');
  const coffret = P.find((p) => p.cle === 'coffret-noel');
  return html`
<section class="ouverture-accueil" id="debut">
  <div class="ouverture-accueil-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.sur')}</p>
    <h1 class="titre-xl" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.l1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('accueil.hero.l2')}</em></span></span><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.l3')}</span></span></h1>
    <p class="chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="actions" data-anime="gsap">
      ${c.lien('boutique', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="info-cle" href="#noel" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.t('accueil.hero.info')}</a>
    </div>
  </div>
  <div class="ouverture-accueil-visuel">
    ${c.media({ nom: 'accueil-schiste', alt: c.s('pages.accueil.partageAlt'), cadrage: '58% 55%', cadrageMobile: '50% 55%', priorite: true, classe: 'cadre-savon', sizes: '(max-width: 760px) 92vw, 50vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
    <canvas class="bulles" data-bulles data-effet="bulles" data-superpose aria-hidden="true"></canvas>
  </div>
</section>

<section class="bande bande--olive noel" id="noel">
  ${c.media({ nom: 'grok/noel-fond', alt: c.s('accueil.noel.alt'), cadrage: '70% 50%', classe: 'bande-fond', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur noel-grille">
    <div class="noel-texte">
      <p class="surtitre surtitre--miel" data-anime>${c.t('accueil.noel.sur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('accueil.noel.titre')}</h2>
      <p data-anime>${c.t('accueil.noel.texte')}</p>
      <ul class="liste-coche" data-anime="cascade"><li>${c.t('accueil.noel.l1')}</li><li>${c.t('accueil.noel.l2')}</li><li>${c.t('accueil.noel.l3')}</li></ul>
    </div>
    <div class="noel-offre" data-panier-produit data-anime>
      <p class="prix-geant" data-prix>${coffret.prix} €</p>
      <p class="noel-actions">
        <button type="button" class="bouton bouton--miel" data-panier-ajouter="coffret-noel" data-nom="${coffret.nom}" data-prix="${coffret.prix}" data-survol="magnetique">${c.t('commun.ajouterAuPanier')}</button>
        <button type="button" class="lien-fiche lien-fiche--miel" data-fiche-ouvrir="coffret-noel" aria-label="${c.s('commun.voirFicheLabel', { nom: coffret.nom })}">${c.t('accueil.noel.voir')}</button>
      </p>
    </div>
  </div>
</section>

<section class="section gamme" id="gamme">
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
  <p class="conteneur centre" data-anime>${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('accueil.gamme.tout') })}</p>
</section>

${ingredients(c, {
  id: 'methode', sur: c.t('accueil.methode.sur'), titre: c.tb('accueil.methode.titre'),
  avant: html`<p data-anime>${c.t('accueil.methode.texte')}</p>
    <ul class="chiffres-savon" data-anime="cascade">
      <li><strong><span data-compteur="100">100</span> %</strong> ${c.t('accueil.methode.c1')}</li>
      <li><strong>0</strong> ${c.t('accueil.methode.c2')}</li>
      <li><strong>0</strong> ${c.t('accueil.methode.c3')}</li>
      <li><strong>8 à 10 %</strong> ${c.t('accueil.methode.c4')}</li>
    </ul>
    <p class="ingredients-sous-titre" data-anime>${c.t('accueil.methode.ingredients')}</p>`,
  apres: html`<p class="ingredients-lien" data-anime>${c.lien('savons', { classe: 'lien-fleche', texte: c.t('accueil.methode.lien') })}</p>`,
})}

<section class="bande bande--olive autour" id="autour">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre surtitre--miel" data-anime>${c.t('accueil.autour.sur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('accueil.autour.titre')}</h2>
    </div>
    <div class="tete-section-texte">
      <p data-anime>${c.t('accueil.autour.texte')}</p>
      <p class="rail-boutons" data-anime><button type="button" class="rail-bouton" data-rail-precedent="rail-autour" aria-label="${c.s('commun.precedent')}"><span aria-hidden="true">←</span></button><button type="button" class="rail-bouton" data-rail-suivant="rail-autour" aria-label="${c.s('commun.suivant')}"><span aria-hidden="true">→</span></button></p>
    </div>
  </div>
  <div class="rail" id="rail-autour" tabindex="0" role="region" aria-label="${c.s('accueil.autour.region')}">
    <div class="rail-piste grille-produits" data-anime="cascade">
      ${plats.slice(0, 2).map((p) => carte(c, p, { classe: 'produit--rail' }))}
      <div class="carte-photo carte-photo--rail">${c.media({ nom: 'ceramique-tete', alt: alt(c, 'ceramique-tete'), classe: 'carte-photo-media', sizes: '(max-width: 760px) 70vw, 24vw' })}</div>
      ${plats.slice(2, 4).map((p) => carte(c, p, { classe: 'produit--rail' }))}
      ${bougies.map((p) => carte(c, p, { classe: 'produit--rail' }))}
      <div class="carte-lien carte-lien--rail">${c.lien('ceramiques', { classe: 'bouton bouton--miel', texte: c.t('accueil.ceramiques.lien') })}</div>
    </div>
  </div>
</section>

<section class="section atelier" id="atelier">
  <div class="conteneur atelier-grille">
    <div class="atelier-photos">
      ${c.media({ nom: 'atelier-chalet', alt: alt(c, 'atelier-chalet'), cadrage: '45% 50%', classe: 'atelier-chalet cadre-arrondi', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'nadine', alt: alt(c, 'nadine'), cadrage: '60% 35%', classe: 'atelier-nadine', sizes: '(max-width: 760px) 40vw, 16vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    </div>
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.atelier.sur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('accueil.atelier.titre')}</h2>
      <p data-anime>${c.t('accueil.atelier.texte')}</p>
      <ul class="chiffres-atelier" data-anime="cascade">
        <li><strong data-compteur="4.9">4,9</strong><span>${c.t('accueil.atelier.note')}</span></li>
        <li><strong data-compteur="475">475</strong><span>${c.t('accueil.atelier.ventes')}</span></li>
        <li><strong>2017</strong><span>${c.t('accueil.atelier.depuis')}</span></li>
      </ul>
      <p class="atelier-points" data-anime><span class="pastille-miel" aria-hidden="true"></span>${c.t('accueil.atelier.points')}</p>
      <p class="actions" data-anime>${c.lien('contact', { ancre: 'ecrire', params: 'sujet=rdv', classe: 'bouton bouton--contour', texte: c.t('accueil.atelier.rdv') })}${c.lien('contact', { ancre: 'points', classe: 'lien-fleche', texte: c.t('accueil.ou.lien') })}</p>
    </div>
  </div>
</section>

${appel(c)}

${fiches(c, [...savons, ...plats.slice(0, 4), ...bougies, coffret])}
`;
};

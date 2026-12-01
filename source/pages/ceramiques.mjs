/* Céramiques et bougies : ouverture « 22 porte-savons » en très grand sur l'atelier de céramiste, le bestiaire des
   porte-savons, bijoux et petites pièces (photos de l'atelier), les bougies (effet propre « flamme »), les coffrets. */
import { html } from '../../outils/gabarit.mjs';
import { carte, fiches } from '../gabarits/produits.mjs';
import { appel, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'ceramiques', fichier: 'ceramiques', imagePartage: 'grok/ceramiques-ouverture-1280.webp' };

export default (c) => {
  const P = c.donnees.produits;
  const COEURS = ['chat-gris', 'petite-foret', 'champignons', 'sorciere', 'marin', 'lutin', 'jardin', 'tortue'];
  const plats = COEURS.map((k) => P.find((p) => p.cle === k));
  const bougies = P.filter((p) => p.rayon === 'bougies');
  const coffrets = P.filter((p) => ['coffret-noel', 'shampooing-coffret', 'rasage'].includes(p.cle));
  return html`
<section class="ouverture-ceramiques" id="debut">
  ${c.media({ nom: 'grok/ceramiques-ouverture', alt: c.s('ceramiques.alt'), cadrage: '85% 50%', cadrageMobile: '72% 50%', priorite: true, classe: 'ouverture-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur ouverture-ceramiques-grille">
    <p class="nombre-geant" data-iris-centre data-effet="nombre"><strong>${c.t('ceramiques.nombre')}</strong><span>${c.t('ceramiques.nombreMot')}</span></p>
    <div class="ouverture-ceramiques-texte">
      <p class="surtitre" data-anime="gsap">${c.t('ceramiques.sur')}</p>
      <h1 class="titre-xl" data-anime="gsap">${c.tb('ceramiques.titre')}</h1>
      <p class="chapo masque-ecran-tres-bas" data-anime="gsap">${c.t('ceramiques.texte')}</p>
      <p class="actions" data-anime="gsap"><a class="bouton" href="#bestiaire" data-action-principale>${c.t('ceramiques.action')}</a><span class="info-cle" data-info-cle><span class="pastille-miel" aria-hidden="true"></span>${c.t('ceramiques.info')}</span></p>
    </div>
  </div>
</section>

<section class="section bestiaire" id="bestiaire">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre" data-anime>${c.t('ceramiques.bestiaireSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('ceramiques.bestiaireTitre')}</h2>
    </div>
    <p class="tete-section-texte" data-anime>${c.t('ceramiques.bestiaireTexte')}</p>
  </div>
  <div class="conteneur grille-produits grille-produits--4" data-anime="cascade">${plats.map((p) => carte(c, p))}</div>
  <p class="conteneur centre" data-anime>${c.lien('boutique', { params: 'rayon=porte-savons', ancre: 'catalogue', classe: 'bouton', texte: c.t('ceramiques.tousPorteSavons') })}</p>
</section>

<section class="section autres" id="autres">
  <div class="conteneur autres-grille">
    <div>
      <p class="surtitre" data-anime>${c.t('ceramiques.autresSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('ceramiques.autresTitre')}</h2>
      <p data-anime>${c.t('ceramiques.autresTexte')}</p>
    </div>
    <ul class="mosaique" role="list" aria-label="${c.s('ceramiques.region')}" data-anime="cascade">
      ${['ceramique-pendentif', 'ceramique-tete', 'ceramique-boules', 'ceramique-rasage'].map((n) => html`<li>${c.media({ nom: n, alt: alt(c, n), classe: 'mosaique-media', sizes: '(max-width: 760px) 46vw, 24vw', attrs: 'data-fx="vitesse" data-fx-force="2"' })}</li>`)}
    </ul>
  </div>
</section>

<section class="bande bande--olive bougies" id="bougies">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre surtitre--miel" data-anime>${c.t('ceramiques.bougiesSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.tb('ceramiques.bougiesTitre')}</h2>
    </div>
    <p class="tete-section-texte" data-anime>${c.t('ceramiques.bougiesTexte')}</p>
  </div>
  <div class="conteneur grille-produits grille-produits--4 grille-bougies">${bougies.map((p) => carte(c, p))}</div>
</section>

<section class="section coffrets" id="coffrets">
  <div class="conteneur tete-section">
    <div>
      <p class="surtitre" data-anime>${c.t('ceramiques.coffretsSur')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('ceramiques.coffretsTitre')}</h2>
    </div>
    <p class="tete-section-texte" data-anime>${c.t('ceramiques.coffretsTexte')}</p>
  </div>
  <div class="conteneur grille-produits grille-produits--3" data-anime="cascade">${coffrets.map((p) => carte(c, p))}</div>
</section>

${appel(c)}

${fiches(c, [...plats, ...bougies, ...coffrets])}
`;
};

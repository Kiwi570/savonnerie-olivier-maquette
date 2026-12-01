/* Blocs qui reviennent d'une page à l'autre : ingrédients, points de vente, appel final.
   Même style partout, disposition réglée par la page. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Texte alternatif d'une image, tiré de donnees/images.json (une seule source). */
export function alt(c, nom) {
  const d = c.donnees.images;
  const liste = Array.isArray(d) ? d : d && d.images ? d.images : Object.values(d || {});
  const e = liste.find((x) => x && x.nom === nom);
  return e ? e.alt : '';
}

const ICONES = {
  olive: '<path d="M8 26 C 14 18 20 12 27 6"/><ellipse cx="13" cy="19" rx="4" ry="5.5" transform="rotate(-35 13 19)"/><path d="M19 14 c-5 -1 -8 -5 -8 -5 c5 -2 8 1 8 5z"/>',
  coco: '<circle cx="16" cy="17" r="10"/><path d="M8 13 q8 4 16 0"/><circle cx="13" cy="10" r="1"/><circle cx="18" cy="10" r="1"/>',
  karite: '<path d="M16 5 c7 4 9 10 9 14 a9 9 0 0 1 -18 0 c0 -4 2 -10 9 -14z"/><path d="M12 20 q4 3 8 0"/>',
  avocat: '<path d="M16 4 c6 0 8 8 9 14 a9 9 0 0 1 -18 0 c1 -6 3 -14 9 -14z"/><circle cx="16" cy="19" r="4"/>',
  abricot: '<circle cx="16" cy="18" r="9"/><path d="M16 9 c-1 4 -1 14 0 18"/><path d="M17 9 c2 -4 6 -5 8 -4 c-2 3 -5 4 -8 4z"/>',
  noisette: '<path d="M16 8 c7 0 10 7 10 12 a10 8 0 0 1 -20 0 c0 -5 3 -12 10 -12z"/><path d="M9 13 q7 -4 14 0"/><path d="M16 8 v-4"/>',
  argile: '<path d="M5 15 h22 l-3 10 a3 3 0 0 1 -3 2 h-10 a3 3 0 0 1 -3 -2z"/><path d="M9 15 q7 -6 14 0"/>',
  miel: '<path d="M16 5 c4 6 8 10 8 15 a8 8 0 0 1 -16 0 c0 -5 4 -9 8 -15z"/><path d="M12 21 q4 3 8 0"/>',
  lait: '<path d="M11 6 h10 v4 l3 5 v12 a2 2 0 0 1 -2 2 h-12 a2 2 0 0 1 -2 -2 v-12 l3 -5z"/><path d="M8 17 h16"/>',
  cire: '<path d="M16 5 l9 5 v11 l-9 5 l-9 -5 v-11z"/><path d="M16 11 l4 2.5 v5 l-4 2.5 l-4 -2.5 v-5z"/>',
  plantes: '<path d="M16 28 v-20"/><path d="M16 14 c-6 0 -8 -5 -8 -7 c5 0 8 3 8 7z"/><path d="M16 20 c6 0 8 -5 8 -7 c-5 0 -8 3 -8 7z"/>',
  essentielles: '<path d="M12 12 h8 v14 a2 2 0 0 1 -2 2 h-4 a2 2 0 0 1 -2 -2z"/><path d="M14 12 v-4 h4 v4"/><path d="M16 8 v-3"/><path d="M16 17 c2 2 2 4 0 5 c-2 -1 -2 -3 0 -5z"/>',
};
const LISTE = [
  ['olive', "Huile d'olive"], ['coco', 'Huile de coco'], ['karite', 'Beurre de karité'], ['avocat', "Huile d'avocat"],
  ['abricot', "Huile d'abricot"], ['noisette', 'Huile de noisette'], ['argile', 'Argile'], ['miel', 'Miel'],
  ['lait', 'Lait de chèvre'], ['cire', "Cire d'abeille"], ['plantes', 'Plantes'], ['essentielles', 'Huiles essentielles'],
];

/* Bande des ingrédients : les noms et leurs petits dessins se tracent un à un (effet propre « ingredients »). */
export function ingredients(c, { titre, texte = '', id = 'ingredients', sur = '', avant = '', apres = '' } = {}) {
  return html`<section class="bande bande--photo ingredients" id="${id}">
  ${c.media({ nom: 'grok/ingredients-fond', alt: alt(c, 'grok/ingredients-fond'), cadrage: '75% 50%', classe: 'bande-fond', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur ingredients-carte">
    ${sur ? html`<p class="surtitre" data-anime>${sur}</p>` : ''}
    <h2 class="titre-m" data-anime="lignes">${titre}</h2>
    ${texte ? html`<p class="ingredients-texte" data-anime>${texte}</p>` : ''}
    ${avant}
    <ul class="ingredients-liste">${LISTE.map(([k, n], i) => html`<li style="--i:${i}" data-effet="ingredients"><svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${brut(ICONES[k])}</svg><span>${n}</span></li>`)}</ul>
    ${apres}
  </div>
</section>`;
}

/* Points de vente : l'atelier sur rendez-vous et les deux commerçants de Cendras, avec un dessin des collines. */
export function points(c, { titre, sur, texte, id = 'points', lien = false, plan = false } = {}) {
  const pts = c.donnees.points;
  const plans = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.nom + ', ' + p.adresse)}`;
  return html`<section class="section points" id="${id}">
  <div class="conteneur points-grille">
    <div>
      <p class="surtitre" data-anime>${sur}</p>
      <h2 class="titre-l" data-anime="lignes">${titre}</h2>
      <p data-anime>${texte}</p>
      <figure class="collines" data-visuel>
        <svg viewBox="0 0 520 220" role="img" aria-label="${c.s('contact.carteAlt')}" data-fx="trace">
          <path d="M0 170 C 60 120 110 110 160 140 S 260 90 320 120 S 430 70 520 110" />
          <path d="M0 200 C 80 160 150 170 220 180 S 360 150 430 165 S 500 160 520 170" />
          <path d="M40 210 C 140 196 260 205 380 198 S 480 196 520 200" />
          <g class="collines-olivier"><path d="M392 92 v-22"/><path d="M392 76 c-10 -2 -14 -10 -14 -10 c8 -2 14 3 14 10z"/><path d="M392 72 c9 -3 12 -11 12 -11 c-8 -1 -12 4 -12 11z"/></g>
          <g class="collines-repere" data-repere><circle cx="392" cy="104" r="9"/><text x="392" y="108">1</text></g>
          <g class="collines-repere" data-repere><circle cx="150" cy="186" r="9"/><text x="150" y="190">2</text></g>
          <g class="collines-repere" data-repere><circle cx="178" cy="190" r="9"/><text x="178" y="194">3</text></g>
        </svg>
        <figcaption>${c.t('contact.carte')}</figcaption>
      </figure>
    </div>
    <ol class="points-liste" data-anime="cascade">${pts.map((p, i) => html`<li class="point">
      <span class="point-num" aria-hidden="true">${i + 1}</span>
      <div>
        <h3 class="point-nom">${p.nom}</h3>
        <p class="point-note">${p.note}</p>
        <p>${p.adresse}<br><a href="tel:${p.telephoneLien}">${p.telephone}</a></p>
        ${plan ? html`<p><a class="lien-fleche" href="${plans(p)}" target="_blank" rel="noopener" aria-label="${c.s('contact.plan')} : ${p.nom} (${c.s('commun.nouvelOnglet')})">${c.t('contact.plan')}</a></p>` : ''}
      </div>
    </li>`)}</ol>
  </div>
  ${lien ? html`<p class="conteneur centre" data-anime>${c.lien('contact', { ancre: 'points', classe: 'lien-fleche', texte: c.t('accueil.ou.lien') })}</p>` : ''}
</section>`;
}

/* Appel final de chaque page : écrire, appeler, et la lettre d'information (simulée). */
export function appel(c, { lettre = true } = {}) {
  return html`<section class="bande bande--photo appel" id="appel">
  ${c.media({ nom: 'grok/appel-fond', alt: alt(c, 'grok/appel-fond'), cadrage: '80% 50%', classe: 'bande-fond', sizes: '100vw', attrs: 'data-fx="zoom"' })}
  <div class="conteneur appel-grille">
    <div class="appel-carte">
      <h2 class="titre-l" data-anime="lignes">${c.tb('appel.titre')}</h2>
      <p data-anime>${c.t('appel.texte')}</p>
      <p class="actions" data-anime>
        ${c.lien('contact', { ancre: 'ecrire', classe: 'bouton', texte: c.t('appel.ecrire'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>
      </p>
    </div>
    ${lettre ? html`<form class="appel-carte lettre" data-formulaire action="#" novalidate data-anime>
      <h3 class="titre-s">${c.t('appel.lettreTitre')}</h3>
      <p>${c.t('appel.lettreTexte')}</p>
      <div class="champ"><label for="l-email-${c.page.cle}">${c.t('appel.lettreEmail')}</label><input id="l-email-${c.page.cle}" name="email" type="email" autocomplete="email" required></div>
      <p class="mention-donnees">${c.tb('appel.lettreDonnees')}</p>
      <button type="submit" class="bouton bouton--miel">${c.t('appel.lettreBouton')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>` : ''}
  </div>
</section>`;
}

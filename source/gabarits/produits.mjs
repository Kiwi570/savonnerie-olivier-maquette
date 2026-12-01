/* Cartes produits de la boutique, communes à l'accueil, à la boutique et aux céramiques.
   Une vraie photo quand elle existe (champ image de donnees/produits.json) ; sinon un visuel dessiné en code,
   aux couleurs de l'article (savon, porte-savon, bougie, coffret), jamais un cadre vide. */
import { html, brut } from '../../outils/gabarit.mjs';

const MOTIFS = {
  vagues: '<path d="M30 58 q10 -8 20 0 t20 0 t20 0 t20 0" /><path d="M36 68 q10 -8 20 0 t20 0 t20 0" />',
  points: '<circle cx="48" cy="58" r="3"/><circle cx="70" cy="52" r="2.5"/><circle cx="92" cy="60" r="3"/><circle cx="60" cy="70" r="2.5"/><circle cx="84" cy="70" r="2"/><circle cx="104" cy="66" r="2.5"/>',
  champignon: '<path d="M62 64 q12 -20 26 0 z" /><path d="M73 64 v10 h4 v-10" /><path d="M92 68 q7 -11 14 0 z" />',
  feuilles: '<path d="M50 66 q12 -16 24 0 q-12 8 -24 0z"/><path d="M82 62 q12 -14 22 0 q-11 7 -22 0z"/>',
  montagne: '<path d="M40 72 l18 -22 l12 14 l10 -10 l20 18 z" />',
  etoiles: '<path d="M60 56 l3 6 l6 1 l-5 4 l1 6 l-5 -3 l-5 3 l1 -6 l-5 -4 l6 -1z"/><path d="M90 60 l2 4 l4 1 l-3 3 l1 4 l-4 -2 l-4 2 l1 -4 l-3 -3 l4 -1z"/>',
  sapins: '<path d="M54 74 l10 -24 l10 24 z"/><path d="M78 74 l8 -18 l8 18 z"/><path d="M96 74 l7 -14 l7 14 z"/>',
  chat: '<path d="M64 74 v-16 l6 6 h12 l6 -6 v16 z"/><circle cx="72" cy="66" r="1.6" fill="#1F2418"/><circle cx="80" cy="66" r="1.6" fill="#1F2418"/>',
  fleurs: '<circle cx="58" cy="62" r="6"/><circle cx="80" cy="58" r="7"/><circle cx="100" cy="64" r="5"/>',
  lune: '<path d="M82 50 a14 14 0 1 0 8 24 a11 11 0 1 1 -8 -24z"/>',
  damier: '<path d="M44 56 h10 v8 h-10z M64 56 h10 v8 h-10z M84 56 h10 v8 h-10z M54 64 h10 v8 h-10z M74 64 h10 v8 h-10z M94 64 h10 v8 h-10z"/>',
  citrouille: '<ellipse cx="76" cy="64" rx="16" ry="11"/><path d="M76 53 v-5" />',
  tasse: '<path d="M64 56 h22 v10 a11 9 0 0 1 -22 0z"/><path d="M86 58 a5 5 0 0 1 0 8" />',
  feuille: '<path d="M44 70 q30 -34 68 -10 q-30 26 -68 10z"/>',
};

export function dessin(p) {
  const st = `--c:${p.couleur}`;
  if (p.dessin === 'savon') {
    return html`<div class="dessin dessin--savon dessin--${p.motif || 'lisse'}" style="${st}" data-visuel aria-hidden="true"><span class="savon-pain"><span class="savon-tampon"></span></span><span class="savon-ombre"></span></div>`;
  }
  if (p.dessin === 'bougie') {
    return html`<div class="dessin dessin--bougie" style="${st}" data-visuel aria-hidden="true"><span class="bougie-halo"></span><span class="bougie-flamme" data-flamme data-effet="flamme"></span><span class="bougie-meche"></span><span class="bougie-pot"><span class="bougie-cire"></span></span><span class="savon-ombre"></span></div>`;
  }
  if (p.dessin === 'coffret') {
    return html`<div class="dessin dessin--coffret" style="${st}" data-visuel aria-hidden="true"><span class="coffret-boite"><span class="coffret-ficelle"></span><span class="coffret-noeud"></span></span><span class="savon-ombre"></span></div>`;
  }
  return html`<div class="dessin dessin--plat" style="${st}" data-visuel aria-hidden="true"><svg viewBox="0 0 152 110" focusable="false"><ellipse cx="76" cy="84" rx="62" ry="12" class="plat-ombre"/><path class="plat-corps" d="M10 56 q0 30 66 30 q66 0 66 -30 z"/><ellipse class="plat-bord" cx="76" cy="56" rx="66" ry="22"/><ellipse class="plat-creux" cx="76" cy="58" rx="54" ry="15"/><g class="plat-motif">${brut(MOTIFS[p.motif] || '')}</g></svg></div>`;
}

/* Carte d'un article : visuel (qui ouvre la fiche), nom, phrase, prix et bouton d'ajout au panier (module panier-en-tiroir). */
export function visuel(c, p, sizes) {
  return p.image ? c.media({ nom: p.image, alt: p.nom, classe: 'produit-media', sizes, ratio: '1 / 1' }) : dessin(p);
}
export function carte(c, p, { classe = '', sizes = '(max-width: 760px) 50vw, 25vw', attrs = '' } = {}) {
  const etiquette = c.s('commun.ajouterLabel', { nom: p.nom });
  return html`<article class="produit ${classe}" data-panier-produit data-rayon="${p.rayon}" data-prix="${p.prix}" data-mots="${(p.nom + ' ' + p.texte + ' ' + p.rayon + ' ' + (p.mots || '')).toLowerCase()}"${brut(attrs ? ' ' + attrs : '')}>
  <div class="produit-visuel">${visuel(c, p, sizes)}<button type="button" class="produit-voir" data-fiche-ouvrir="${p.cle}" aria-label="${c.s('commun.voirFicheLabel', { nom: p.nom })}"><span aria-hidden="true">${c.t('commun.voirFiche')}</span></button></div>
  <div class="produit-texte">
    <h3 class="produit-nom">${p.nom}</h3>
    <p class="produit-phrase">${p.texte}</p>
    <p class="produit-pied"><span class="produit-prix" data-prix>${p.prix} €</span>
      <button type="button" class="produit-ajouter" data-panier-ajouter="${p.cle}" data-nom="${p.nom}" data-prix="${p.prix}" aria-label="${etiquette}">${c.t('commun.ajouter')}</button></p>
  </div>
</article>`;
}

/* Article en ligne détaillée (page Savons) : grand visuel, détails, prix, ajout et fiche. */
export function ligne(c, p) {
  return html`<article class="produit-ligne" data-panier-produit>
  <div class="produit-ligne-visuel produit-visuel">${visuel(c, p, '(max-width: 760px) 40vw, 18vw')}</div>
  <div class="produit-ligne-texte">
    <h3 class="produit-nom">${p.nom}</h3>
    <ul class="details">${p.details.map((d) => html`<li>${d}</li>`)}</ul>
    <p class="produit-pied"><span class="produit-prix" data-prix>${p.prix} €</span>
      <button type="button" class="produit-ajouter" data-panier-ajouter="${p.cle}" data-nom="${p.nom}" data-prix="${p.prix}" aria-label="${c.s('commun.ajouterLabel', { nom: p.nom })}">${c.t('commun.ajouter')}</button>
      <button type="button" class="lien-fiche" data-fiche-ouvrir="${p.cle}" aria-label="${c.s('commun.voirFicheLabel', { nom: p.nom })}">${c.t('commun.voirFiche')}</button></p>
  </div>
</article>`;
}

/* Fiches rapides : un modèle par article montré sur la page, lu par la fenêtre de fiche (site.js).
   Le texte est écrit dans la page ; le script ne fait que le montrer. */
const ACCORDS = { savons: ['chat-gris', 'petite-foret'], soin: ['minimaliste', 'cevenol'], 'porte-savons': ['cevenol', 'patchouli'], bougies: ['coffret-noel', 'bougie-cafe'], coffrets: ['bougie-cafe', 'chat-gris'] };
const RAYON = { savons: 'Savon', soin: 'Soin et rasage', 'porte-savons': 'Porte-savon', bougies: 'Bougie', coffrets: 'Coffret' };
export function fiches(c, liste) {
  const P = c.donnees.produits;
  const vus = new Set();
  return html`${liste.filter((p) => !vus.has(p.cle) && vus.add(p.cle)).map((p) => {
    const accords = (ACCORDS[p.rayon] || []).map((k) => P.find((x) => x.cle === k)).filter((x) => x && x.cle !== p.cle);
    return html`<template data-fiche="${p.cle}">
  <div class="fiche-grille" data-panier-produit>
    <div class="fiche-visuel produit-visuel">${visuel(c, p, '(max-width: 760px) 90vw, 40vw')}</div>
    <div class="fiche-texte">
      <p class="surtitre">${RAYON[p.rayon]}</p>
      <h2 class="titre-m fiche-titre" id="fiche-titre" tabindex="-1">${p.nom}</h2>
      <p class="fiche-prix" data-prix>${p.prix} €</p>
      <p>${p.texte}</p>
      <ul class="details">${p.details.map((d) => html`<li>${d}</li>`)}</ul>
      <p class="fiche-actions"><button type="button" class="bouton" data-panier-ajouter="${p.cle}" data-nom="${p.nom}" data-prix="${p.prix}">${c.t('commun.ajouterAuPanier')}</button></p>
      ${accords.length ? html`<p class="fiche-accord-titre">${c.t(p.rayon === 'savons' ? 'commun.accordSavon' : 'commun.accordAutre')}</p>
      <ul class="fiche-accords">${accords.map((a) => html`<li class="fiche-accord" data-panier-produit><span class="fiche-accord-visuel produit-visuel">${visuel(c, a, '96px')}</span><span class="fiche-accord-nom">${a.nom}<br><b>${a.prix} €</b></span><button type="button" class="produit-ajouter" data-panier-ajouter="${a.cle}" data-nom="${a.nom}" data-prix="${a.prix}" aria-label="${c.s('commun.ajouterLabel', { nom: a.nom })}">${c.t('commun.ajouter')}</button></li>`)}</ul>` : ''}
    </div>
  </div>
</template>`;
  })}`;
}

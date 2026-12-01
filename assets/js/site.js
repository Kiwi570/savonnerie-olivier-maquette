/* Savonnerie du Hameau de l'Olivier : effets propres au projet. Le socle gère l'ouverture, les transitions, l'en-tête,
   le menu, les boucles, les mesures et la bibliothèque d'effets posés par attributs dans les pages.
   Effets du plan (data-effet) : fil-a-couper (intro et gamme), bulles, ingredients, flamme, bandeau-savon, nombre.
   Modules de la bibliothèque : panier-en-tiroir, envol-vers-le-panier (appelé par le panier), catalogue-filtres-flip. */
import { demarrer, boucle, etat, versObjet, quand, aller } from './socle/index.js?v=1';
import { init as initPanier } from './modules/panier-en-tiroir/module.js?v=1';
import { init as initCatalogue } from './modules/catalogue-filtres-flip/module.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const souris = matchMedia('(hover: hover) and (pointer: fine)');

/* ---------- Bulles de savon : quelques bulles irisées montent, éclatent sous la souris ou le doigt. ---------- */
function bulles() {
  const cv = $('[data-bulles]');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const zone = cv.closest('section') || document.body;
  let W = 0, H = 0, dpr = 1;
  const mesurer = () => {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(1.5, devicePixelRatio || 1);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  };
  mesurer();
  new ResizeObserver(mesurer).observe(cv);
  const N = innerWidth < 760 ? 8 : 13;
  const nouvelle = (bas = true) => ({
    x: W * (0.15 + Math.random() * 0.8), y: bas ? H + 30 + Math.random() * H * 0.6 : H * Math.random(),
    r: 12 + Math.random() * (innerWidth < 760 ? 18 : 30), v: 22 + Math.random() * 26, ph: Math.random() * 6.28, eclat: 0,
  });
  const liste = Array.from({ length: N }, () => nouvelle(false));
  let px = -999, py = -999;
  const viser = (e) => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
  zone.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') viser(e); }, { passive: true });
  zone.addEventListener('pointerleave', () => { px = py = -999; });
  zone.addEventListener('pointerdown', (e) => { viser(e); setTimeout(() => { px = py = -999; }, 120); }, { passive: true });
  boucle(cv, (dt, t) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const b of liste) {
      if (b.eclat > 0) {
        b.eclat += dt * 3.2;
        ctx.globalAlpha = Math.max(0, 1 - b.eclat);
        ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.5;
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * 6.28, r1 = b.r * (0.9 + b.eclat * 0.6), r2 = r1 + 6;
          ctx.beginPath(); ctx.moveTo(b.x + Math.cos(a) * r1, b.y + Math.sin(a) * r1); ctx.lineTo(b.x + Math.cos(a) * r2, b.y + Math.sin(a) * r2); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        if (b.eclat >= 1) Object.assign(b, nouvelle(true));
        continue;
      }
      b.y -= b.v * dt;
      b.x += Math.sin(t * 0.8 + b.ph) * 10 * dt;
      if (b.y < -b.r * 2) Object.assign(b, nouvelle(true));
      if (Math.hypot(px - b.x, py - b.y) < b.r + 6) { b.eclat = 0.01; continue; }
      const g = ctx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.35, b.r * 0.1, b.x, b.y, b.r);
      g.addColorStop(0, 'rgba(255,255,255,0.1)');
      g.addColorStop(0.78, 'rgba(255,255,255,0.08)');
      g.addColorStop(0.92, `hsla(${(t * 40 + b.ph * 60) % 360},85%,72%,0.6)`);
      g.addColorStop(1, 'rgba(255,255,255,0.55)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.72, 3.6, 4.5); ctx.stroke();
    }
  });
}

/* ---------- Fil à couper : les savons de la gamme partent serrés en un seul pain, le fil passe, ils se séparent. ---------- */
function filACouper(ST) {
  $$('.gamme-pain').forEach((pain) => {
    const fil = $('.gamme-fil', pain);
    const cartes = $$('.produit', pain);
    if (!cartes.length) return;
    /* Décalage vers le centre de la rangée : chaque carte touche sa voisine (l'écart de la grille disparaît). */
    const decalages = () => {
      const ecart = parseFloat(getComputedStyle(cartes[0].parentElement).columnGap) || 0;
      const rangs = new Map();
      cartes.forEach((c) => { const y = c.offsetTop; if (!rangs.has(y)) rangs.set(y, []); rangs.get(y).push(c); });
      const d = new Map();
      rangs.forEach((r) => r.forEach((c, i) => d.set(c, ((r.length - 1) / 2 - i) * ecart)));
      return d;
    };
    let d = decalages();
    const tl = gsap.timeline({
      scrollTrigger: { trigger: pain, start: 'top 88%', end: 'top 42%', scrub: 0.6, invalidateOnRefresh: true, onRefreshInit: () => { d = decalages(); } },
    });
    tl.fromTo(fil, { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, ease: 'none', duration: 0.45 }, 0)
      .fromTo(cartes, { x: (i, el) => d.get(el) || 0, rotate: (i) => (i % 2 ? 1.2 : -1.2) }, { x: 0, rotate: 0, ease: 'power2.out', duration: 0.55 }, 0.25)
      .to(fil, { opacity: 0.25, duration: 0.3 }, 0.5);
  });
}

/* ---------- Ingrédients : chaque nom et son petit dessin se tracent l'un après l'autre. ---------- */
function ingredients(ST) {
  $$('.ingredients-liste').forEach((ul) => {
    const lis = $$('li', ul);
    lis.forEach((li) => $$('path, circle, ellipse', li).forEach((p) => p.setAttribute('pathLength', '1')));
    ST.create({ trigger: ul, start: 'top 82%', once: true, onEnter: () => ul.classList.add('trace') });
  });
}

/* ---------- Flammes : elles s'allument à l'arrivée de la section, puis vacillent (seulement à l'écran). ---------- */
function flammes(ST) {
  [...new Set($$('[data-flamme]').map((f) => f.closest('.grille-produits')))].filter(Boolean).forEach((g) => {
    const fl = $$('[data-flamme]', g);
    if (!fl.length) return;
    ST.create({ trigger: g, start: 'top 80%', once: true, onEnter: () => g.classList.add('allume') });
    boucle(g, (dt, t) => {
      if (!g.classList.contains('allume')) return;
      fl.forEach((f, i) => {
        const n = Math.sin(t * 9 + i * 1.7) * 0.5 + Math.sin(t * 13.3 + i) * 0.3 + Math.sin(t * 4.1 + i * 2) * 0.2;
        f.style.transform = `translateX(-50%) scale(${1 + n * 0.07}, ${1 + n * 0.12}) skewX(${n * 4}deg)`;
      });
    });
  });
}

/* ---------- Bandeau des savons : la tranche s'élargit jusqu'aux bords au défilement. ---------- */
function bandeau() {
  const f = $('[data-effet="bandeau-savon"]');
  if (!f) return;
  gsap.fromTo(f, { clipPath: 'inset(0% 7% 0% 7% round 32px 32px 0 0)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0 0)', ease: 'none',
    scrollTrigger: { trigger: f, start: 'top 90%', end: 'bottom 40%', scrub: 0.5 } });
}

/* ---------- Le nombre des céramiques monte doucement au défilement. ---------- */
function nombre() {
  const n = $('[data-effet="nombre"]');
  if (!n) return;
  gsap.fromTo(n, { y: 0 }, { y: -70, ease: 'none', scrollTrigger: { trigger: n.closest('section'), start: 'top top', end: 'bottom top', scrub: 0.4 } });
}

/* ---------- Boutique : les rayons de l'ouverture filtrent le catalogue sans recharger. ---------- */
function rayons() {
  $$('[data-rayon-lien]').forEach((a) => a.addEventListener('click', (e) => {
    const b = $(`[data-filtre-groupe="rayon"] button[data-valeur="${a.dataset.rayonLien}"]`);
    if (!b) return;
    e.preventDefault();
    b.click();
    const cat = $('#catalogue');
    if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

/* ---------- Ouverture : le titre de la page arrive ligne à ligne, puis le reste. ---------- */
function ouvrirPage(tl, t0) {
  const lignes = $$('.hero-ligne');
  const titres = lignes.length ? [...new Set(lignes.map((l) => l.closest('[data-anime="gsap"]')))].filter(Boolean) : [];
  const autres = $$('main [data-anime="gsap"]').filter((el) => !titres.includes(el));
  if (lignes.length) {
    tl.set(titres, { opacity: 1 }, t0);
    tl.fromTo(lignes, { yPercent: 108 }, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, t0);
  }
  if (autres.length) tl.fromTo(autres, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, t0 + 0.15);
  tl.call(() => $$('main [data-anime="gsap"]').forEach((el) => el.classList.add('vu')), null, t0 + 0.9);
  return tl;
}

demarrer({
  preparer() {
    const ST = window.ScrollTrigger;
    if (gsap && ST) {
      filACouper(ST);
      ingredients(ST);
      flammes(ST);
      bandeau();
      nombre();
    }
    bulles();
    rayons();
    const tiroir = $('[data-module="panier-en-tiroir"]');
    if (tiroir) initPanier(tiroir).catch((e) => console.error(e));
    const cat = $('[data-module="catalogue-filtres-flip"]');
    if (cat) initCatalogue(cat, { mots: ['article', 'articles'], format: (n) => n + ' €' }).catch((e) => console.error(e));
  },
  /* Intro (2,3 s) : deux fils tombent et tranchent le pain de savon, la tranche du milieu (le logo) file jusqu'à
     l'objet d'ouverture de la page et le panneau s'ouvre en cercle depuis lui (versObjet). */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.intro-pain', { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35 }, 0)
      .fromTo('.intro-fil--1', { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.in' }, 0.22)
      .fromTo('.intro-fil--2', { scaleY: 0 }, { scaleY: 1, duration: 0.3, ease: 'power2.in' }, 0.38)
      .fromTo('.intro-tranche--g', { x: 0, rotate: 0 }, { x: -18, rotate: -4, duration: 0.38 }, 0.52)
      .fromTo('.intro-tranche--d', { x: 0, rotate: 0 }, { x: 18, rotate: 4, duration: 0.38 }, 0.66)
      .to('.intro-fil', { opacity: 0, duration: 0.2 }, 0.72)
      .to('.intro-tranche--g, .intro-tranche--d, .ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.28 }, 0.85);
    versObjet(tl, { a: 0.85, duree: 0.45, ouverture: 0.75 });
    ouvrirPage(tl, 1.35);
    return tl;
  },
  etatFinal() {
    $$('main [data-anime="gsap"]').forEach((el) => el.classList.add('vu'));
    if (gsap) gsap.set(['main [data-anime="gsap"]', '.hero-ligne'], { clearProps: 'transform,opacity' });
    $$('.ingredients-liste').forEach((ul) => ul.classList.add('trace'));
    $$('.grille-bougies').forEach((g) => g.classList.add('allume'));
  },
  arrivee() {
    if (!gsap) return;
    ouvrirPage(gsap.timeline({ delay: 0.12 }), 0);
  },
});

quand('retour', () => {
  $$('.ingredients-liste').forEach((ul) => ul.classList.add('trace'));
  $$('.grille-bougies').forEach((g) => g.classList.add('allume'));
});
/* Arrivée sur une ancre : si un recalcul des positions a ramené la page en haut pendant l'arrivée, on y retourne. */
quand('pret', () => {
  if (!location.hash) return;
  let cible = null;
  try { cible = document.querySelector(decodeURIComponent(location.hash)); } catch {}
  if (!cible) return;
  const verifier = () => {
    const eh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0;
    if (Math.abs(cible.getBoundingClientRect().top - eh) > 60) aller(cible, { instant: true });
  };
  setTimeout(verifier, 200);
  setTimeout(verifier, 700);
});
void etat;

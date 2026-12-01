/* Pont entre les modules de la bibliothèque (pret() de leur socle de démonstration) et le socle de la maquette :
   GSAP, ScrollTrigger et SplitText sont déjà chargés par les pages (defer) ; Flip est chargé à la demande.
   Plus de mode calme (v10.11) ; le défilement adouci du socle n'est pas Lenis : lenis vaut null. */
import { rafraichir } from '../socle/index.js?v=1';
export const socle = { gsap: null, ScrollTrigger: null, SplitText: null, Flip: null, lenis: null, calme: false, rafraichir: () => rafraichir() };

const charge = (src) => new Promise((ok) => {
  const s = document.createElement('script');
  s.src = src; s.onload = ok; s.onerror = ok; document.head.appendChild(s);
});
const gsapPret = () => new Promise((ok) => {
  if (window.gsap) return ok();
  const t0 = performance.now();
  const att = () => (window.gsap || performance.now() - t0 > 4000 ? ok() : setTimeout(att, 30));
  att();
});

export async function pret(besoins = []) {
  const voulus = new Set(besoins.map((b) => b.toLowerCase()));
  await gsapPret();
  if (voulus.has('flip') && !window.Flip) await charge('/assets/vendor/Flip.min.js');
  const g = window.gsap || null;
  socle.gsap = g;
  if (g && window.ScrollTrigger && !socle.ScrollTrigger) { g.registerPlugin(window.ScrollTrigger); socle.ScrollTrigger = window.ScrollTrigger; }
  if (g && window.SplitText && !socle.SplitText) { g.registerPlugin(window.SplitText); socle.SplitText = window.SplitText; }
  if (g && window.Flip && !socle.Flip) { g.registerPlugin(window.Flip); socle.Flip = window.Flip; }
  return socle;
}

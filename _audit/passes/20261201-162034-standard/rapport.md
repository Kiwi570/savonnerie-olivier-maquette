# Rapport d’audit

Projet : `savonnerie-olivier-maquette` · 01/12/2026 17:40:46 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **69 échec(s)**
- Passe : `20261201-162034-standard` · version ?v=1
- Échecs : **69**
- À regarder : **26**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (2), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), films des épinglages (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (6), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | ⚠ à regarder | galerie générique sur / |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### premier écran : bouton principal hors de l’écran (4)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.ouverture-accueil-texte:nth-of-type(1) > div.actions > a.bouton:nth-of-type(1) « Voir la boutique » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.conteneur.ouverture-contact-carte > p.actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/ceramiques` — div.conteneur.ouverture-ceramiques-grille > div.ouverture-ceramiques-texte > p.actions:nth-of-type(3) > a.bouton « Voir les porte-savons » _(320×568 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.conteneur.ouverture-contact-carte > p.actions:nth-of-type(3) > a.bouton « Écrire à Nadine » _(320×568 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (5)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouverture-accueil-texte:nth-of-type(1) > div.actions > a.info-cle:nth-of-type(2) « Coffret de Noël du Hameau : 29 € » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.ouverture-contact-carte > p.info-cle:nth-of-type(3) « 06 12 96 92 70 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/ceramiques` — div.conteneur.ouverture-ceramiques-grille > div.ouverture-ceramiques-texte > p.actions:nth-of-type(3) > span.info-cle « Porte-savons de 15 à 24 € » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouverture-contact-carte > p.info-cle:nth-of-type(4) « Atelier uniquement sur rendez-vous · 06 12 96 92 7 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/savons` — div.conteneur.ouverture-savons-tete:nth-of-type(1) > div.ouverture-savons-pied > p.actions:nth-of-type(2) > span.info-cle « Surgras de 8 à 10 % · à partir de 7 € » _(320×568 normal, 320×568 sansJs)_

### zone tactile sous 44 px (6)

- **zone tactile sous 44 px** — `/` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 34 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/404` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 33 × 44 px _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/boutique` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 33 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/ceramiques` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 33 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/contact` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 33 × 44 px _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/savons` — div:nth-of-type(2) > ul > li:nth-of-type(1) > a « Etsy » — 33 × 44 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### textes qui se chevauchent (27)

- **textes qui se chevauchent** — `/` — div.ouverture-accueil-texte:nth-of-type(1) > h1.titre-xl > span.ligne-masque:nth-of-type(1) > span.hero-ligne « Des savons doux, » — avec h1.titre-xl > span.ligne-masque:nth-of-type(2) > span.hero-ligne > em « faits main » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — h1.titre-xl > span.ligne-masque:nth-of-type(2) > span.hero-ligne > em « faits main » — avec div.ouverture-accueil-texte:nth-of-type(1) > h1.titre-xl > span.ligne-masque:nth-of-type(3) > span.hero-ligne « dans les Cévennes » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/404` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/404` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/404` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/404` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/boutique` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/boutique` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/boutique` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/boutique` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/ceramiques` — section#debut > div.conteneur.ouverture-ceramiques-grille > p.nombre-geant > strong « 22 » — avec section#debut > div.conteneur.ouverture-ceramiques-grille > p.nombre-geant > span « porte-savons » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **textes qui se chevauchent** — `/ceramiques` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/ceramiques` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/ceramiques` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/ceramiques` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/contact` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/contact` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/contact` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/contact` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/savons` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(4) > a « Céramiques » _(768×1024 normal)_
- **textes qui se chevauchent** — `/savons` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(5) > a « Contact » _(768×1024 normal)_
- **textes qui se chevauchent** — `/savons` — footer#pied > div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) « 790 chemin de l'Olivier, 30480 Cendras 06 12 96 92 » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_
- **textes qui se chevauchent** — `/savons` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p:nth-of-type(2) > span.selectionnable « savonneriedelolivier@gmail.com » — avec nav > ul > li:nth-of-type(6) > a « Retour en haut » _(768×1024 normal)_

### image non chargée (6)

- **image non chargée** — `/` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **image non chargée** — `/404` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **image non chargée** — `/boutique` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **image non chargée** — `/ceramiques` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **image non chargée** — `/contact` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **image non chargée** — `/savons` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### titres dans l’ordre (1)

- **titres dans l’ordre** — `/boutique` — article#patchouli > div.produit-texte:nth-of-type(2) > h3.produit-nom « Le Patchouli » — h1 suivi de h3 _(390×844 normal, 390×844 sansJs, 1366×768 normal, 1366×768 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/boutique` — button[data-valeur="tout"] > .cff__nb[aria-hidden="true"] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/savons` — .rangee-item:nth-child(1) ; .rangee-item:nth-child(2) ; .rangee-item:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal, 1366×768 normal)_

### lien profond (12)

- **lien profond** — `/ceramiques → /boutique#coffret-noel` — section pas en haut de l'écran (6470 px) _(1366×768 lien profond)_
- **lien profond** — `/ceramiques → /boutique#coffret-noel` — section pas en haut de l'écran (8008 px) _(390×844 lien profond)_
- **lien profond** — `/savons → /boutique#patchouli` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/savons → /boutique#cevenol` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/savons → /boutique#frais-fruite` — section introuvable à l’arrivée _(1366×768 lien profond)_
- **lien profond** — `/savons → /boutique#lait-chevre` — section introuvable à l’arrivée _(1366×768 lien profond)_
- **lien profond** — `/savons → /boutique#cristal-roche` — section introuvable à l’arrivée _(1366×768 lien profond)_
- **lien profond** — `/savons → /boutique#aventurine` — section introuvable à l’arrivée _(1366×768 lien profond)_
- **lien profond** — `/ceramiques → /boutique#marin` — section pas en haut de l'écran (1163 px) _(1366×768 lien profond)_
- **lien profond** — `/ceramiques → /boutique#champignons` — section pas en haut de l'écran (1163 px) _(1366×768 lien profond)_
- **lien profond** — `/ceramiques → /boutique#petite-foret` — section pas en haut de l'écran (1606 px) _(1366×768 lien profond)_
- **lien profond** — `/ceramiques → /boutique#chat-gris` — section pas en haut de l'écran (2072 px) _(1366×768 lien profond)_

### positions non recalculées après un changement de hauteur (6)

- **positions non recalculées après un changement de hauteur** — `/boutique` — Tout36 — décalage de 4296 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/boutique` — Savons6 — décalage de 926 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/boutique` — Soin et rasage3 — décalage de 475 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/boutique` — Porte-savons22 — décalage de 2775 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/boutique` — Bougies4 — décalage de 450 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/boutique` — Coffrets1 — décalage de 499 px _(1366×768)_

## À regarder

### « à compléter » visible (5)

- **« à compléter » visible** — `boutique.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `ceramiques.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `savons.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : galerie horizontale générique (point 6) (1)

- **grille : galerie horizontale générique (point 6)** — `/` — le métier a-t-il son geste (feuilleter un bac, empiler des planches, tourner les pages, ouvrir un tiroir) ? Modules bac-a-feuilleter, planches-empilees ; si la rangée qui défile est le geste du métier, ajouter data-grille="scene"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/boutique` — 0 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### texte de contenu sous 13 px (ordinateur) (11)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#noel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#methode > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouverture-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/boutique` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ceramiques` — section#debut > figure.media.ouverture-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ceramiques` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouverture-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savons` — section#ingredients > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/savons` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_

### section sans visuel (3)

- **section sans visuel** — `/boutique` — section#debut « Boutique Toute la boutique Savons, porte-savons, b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#ecrire « Écrire Un message pour Nadine Adresse 790 chemin d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/savons` — section#methode « La méthode Trois choses à savoir 1 Sans chauffer L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/boutique` — span.bougie-flamme — flamme : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 73 min de travail pour 75 min de budget, 22 min d’attente de l’utilisateur.
- Journal : « construction : accueil » 55 min pour 40 prévues.
- Journal : « aperçu de l'accueil en films » 8 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /boutique, /ceramiques, /contact, /savons.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2632 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2547 ms depuis le premier octet
- Ouverture /ceramiques (1366×768) : 2496 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2426 ms depuis le premier octet
- Ouverture /savons (1366×768) : 2456 ms depuis le premier octet
- Ouverture / (390×844) : 2506 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2507 ms depuis le premier octet
- film de l'ouverture /boutique 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /ceramiques (390×844) : 2500 ms depuis le premier octet
- film de l'ouverture /ceramiques 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2426 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /savons (390×844) : 2454 ms depuis le premier octet
- Bords de l’écran : 461 images d’intro, 33 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /ceramiques : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /savons : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 434, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 0 % d'images lentes sur 327, tâche la plus longue 67 ms
- Fluidité /ceramiques 1366×768 (molette) : 0 % d'images lentes sur 386, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 224, tâche la plus longue 0 ms
- Fluidité /savons 1366×768 (molette) : 0 % d'images lentes sur 292, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1411, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /ceramiques 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /savons 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /ceramiques : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /savons : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```

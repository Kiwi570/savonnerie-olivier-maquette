# Rapport d’audit

Projet : `savonnerie-olivier-maquette` · 01/12/2026 17:59:51 · 4 min · 3 page(s) · audit standard ciblé sur /,/ceramiques,/contact (étapes : mesures, parcours)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261201-165600-standard-cible-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **8**
- Non lancé : **0**
- Contrôles passés : mesures (33), balayage (3), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (8), liens vers la page en cours (3), changements de hauteur (3)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-162034-standard | standard | toutes | toutes | 69 | 26 | 1 | échecs |
| 20261201-164440-standard-partiel | standard | toutes | fichiers, mesures, parcours | 4 | 18 | 0 | échecs |
| **20261201-165600-standard-cible-partiel** (celle-ci) | standard | /,/ceramiques,/contact | mesures, parcours | 3 | 8 | 0 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/ceramiques` — section#debut > div.conteneur.ouverture-ceramiques-grille > p.nombre-geant > strong « 22 » — avec section#debut > div.conteneur.ouverture-ceramiques-grille > div.ouverture-ceramiques-texte > p.surtitre:nth-of-type(1) « Céramiques et bougies » _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl)_

### lien profond (2)

- **lien profond** — `/ → /contact?sujet=rdv#ecrire` — section pas en haut de l'écran (639 px) _(390×844 lien profond)_
- **lien profond** — `/ceramiques → /contact#ecrire` — section pas en haut de l'écran (639 px) _(390×844 lien profond)_

## À regarder

### texte de contenu sous 13 px (ordinateur) (7)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#noel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#methode > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/ceramiques` — section#debut > figure.media.ouverture-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/ceramiques` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouverture-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#appel > figure.media.bande-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#ecrire « Écrire Un message pour Nadine Adresse 790 chemin d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /, /ceramiques, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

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

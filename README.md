# Savonnerie du Hameau de l'Olivier — maquette

Maquette du nouveau site de la Savonnerie du Hameau de l'Olivier (Nadine Hervat, Cendras), direction « Le Hameau au soleil ».
Adresse prévue : https://savonnerie-olivier-maquette.vercel.app

Pages : accueil, boutique (36 articles, panier simulé), savons et fabrication, céramiques et bougies, contact et points de vente, page introuvable.

## Construire

```
node outils/generer.mjs                       # pages HTML depuis donnees/ et source/
node _biblio/images/produire.mjs plan-images.json   # images (pipeline de la bibliothèque)
node _biblio/images/partage.mjs               # images de partage
node _audit/audit.mjs                         # audit standard
```

Les textes sont dans `donnees/textes/fr.json`, les articles dans `donnees/produits.json`, les points de vente dans `donnees/points.json`. Ne jamais modifier les pages `.html` à la main.

## À fournir par la cliente (à compléter)

- Mentions légales : éditrice (Nadine Hervat, entrepreneur individuel, SIRET 479 583 908 00039), hébergeur Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaire de contact, lettre d'information, commandes).
- Assurance responsabilité civile, et dossier d'information produit des cosmétiques (règlement CE 1223/2009) si Nadine veut afficher des allégations (« hydratant », « apaisant »…).
- Moyens de paiement acceptés et frais d'envoi : la commande de la maquette propose seulement le retrait à l'atelier sur rendez-vous.
- Crédits : les images marquées « Illustration générée » ont été créées par IA (Grok) ; la mention reste sur le site final.

### Retiré du site ou remplacé faute d'information

| Élément | Page | Ce qui est affiché à la place |
|---|---|---|
| Photos des articles vendus (seul Le Cévenol a une vraie photo sur le site Wix) | Accueil, boutique, céramiques | Un visuel dessiné aux couleurs de l'article : à remplacer par les photos Etsy de Nadine |
| Prix des savons photographiés à l'atelier (savon apaisant, vitaminé, pain d'épice, crémeux au lait) | Savons | « Demandez à Nadine ceux qui sont disponibles » |
| Marchés, jours et horaires | Accueil, contact | « sur les marchés de la région », « Les marchés et leurs dates seront annoncés ici » |
| Horaires de l'atelier | Contact | « Uniquement sur rendez-vous » (repris du site actuel) |
| Composition complète (INCI) et allergènes de chaque savon | Savons | « Composition complète sur l'étiquette de chaque savon » |
| 12 articles Etsy non lus (48 en tout, 36 repris) | Boutique | Absents |
| Frais d'envoi | Boutique | Retrait à l'atelier seulement dans la commande simulée |

### Reformulé pour respecter les règles des cosmétiques

- « Sans produits chimiques » (site actuel) : non repris (allégation refusée par le règlement UE 655/2013).
- « Lithothérapie », « savon bien-être » à l'aventurine (Etsy) : non repris (allégation de santé).
- « Hydratant », « protecteur » : non repris sans justificatif.

### Incohérences du site actuel

Adresses des pages inversées (/lefilm mène à Fabrication, /lefil au film) ; pages « La gamme » et « Mes créations » sans aucun produit ; page « Me contacter » sans coordonnées ; menu « More » vide ; passage du « je » au « nous » ; Instagram au nom personnel (hervatnadine) alors que les autres réseaux portent le nom de la savonnerie ; bandeau publicitaire Wix.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), panier et paiement simulés, formulaires simulés, mentions « à compléter » du pied de page, phrases d'attente ci-dessus.
- Brancher : un vrai paiement (ou les liens Etsy), l'envoi des formulaires, la lettre d'information.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Sources

Site Wix actuel, boutique Etsy SavonneriedeLOlivier (prix en euros, 4,9/5 sur 150 avis, 475 ventes, lus le 1er décembre 2026), fiche Sirene de l'INSEE, étiquettes visibles sur les photos du site. Relevé complet : `_suivi/releve.md`.

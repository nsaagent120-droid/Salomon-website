# SALOMON — site vitrine

Site statique de **SALOMON**, laboratoire de cybersécurité du groupe Citadel :
audit de firmware, conformité CRA, intrusion autorisée et reverse engineering.

Aucun build, aucune dépendance externe, aucun cookie. Trois fichiers d'assets
(CSS, JS, logo SVG) et des pages HTML autonomes.

## Structure

```
.
├── index.html               Accueil
├── offres.html              Quatre offres (pré-audit, approfondi, intrusion, reverse)
├── methode.html             Déroulé, niveaux de preuve, garde-fous
├── secteurs.html            IoT, industrie/OT, réseaux, impression, mobilité
├── entreprise.html          Positionnement, principes, R&D
├── contact.html             Coordonnées + formulaire mailto
├── mentions-legales.html    Éditeur, hébergement, données, PI
├── 404.html                 Page d'erreur (relative, compatible GitHub Pages)
├── assets/
│   ├── style.css            Design system complet (responsive, print, a11y)
│   ├── site.js              Nav mobile, révélation, année, composition mailto
│   └── logo.svg             Monogramme SALOMON
├── robots.txt
├── sitemap.xml              À compléter avec le domaine réel
├── .nojekyll                Désactive Jekyll sur GitHub Pages
└── README.md
```

## Prévisualisation locale

```bash
python3 -m http.server 8000
# puis http://localhost:8000/
```

Un simple double-clic sur `index.html` fonctionne aussi : tous les liens et
assets sont relatifs.

## Déploiement — GitHub Pages

Le site est publié depuis le dépôt `nsaagent120-droid/Salomon-website`,
branche `main`, dossier `/ (root)`, via GitHub Pages :

**https://nsaagent120-droid.github.io/Salomon-website/**

Aucune étape de build n'est nécessaire. `.nojekyll` évite le traitement Jekyll.
Pour redéployer : pousser sur `main`, GitHub Pages reconstruit le site
automatiquement.

## À faire avant publication

- [x] **URL** : `sitemap.xml`, `robots.txt` et balises canoniques pointent vers
      `https://nsaagent120-droid.github.io/Salomon-website/`.
- [ ] **Mentions légales** : compléter les références d'immatriculation de
      l'éditeur dès qu'elles sont disponibles (dénomination, siège, SIREN).
- [ ] **Hébergement** : confirmer GitHub Pages (ou adapter la section
      « Hébergement » de `mentions-legales.html`).
- [x] Vérifier les coordonnées : `01 46 64 29 75`, `01 48 66 71 85`,
      `salomon.research@gmail.com`.

## Choix techniques

- **Thème** : bleu marine `#0a1d33` / or `#c9a227`, papier `#f7f5ef`.
- **Polices système** : aucune requête vers un CDN de polices.
- **Formulaire** : le bouton « Composer l'e-mail » ouvre le client de messagerie
  via `mailto:` ; aucune donnée n'est envoyée à un serveur. Le paramètre
  `?sujet=` présélectionne l'objet (utilisé par les liens des offres).
- **Accessibilité** : lien d'évitement, navigation clavier, `aria-current`,
  contrastes renforcés, respect de `prefers-reduced-motion`, styles d'impression.
- **Compatibilité** : HTML5 sémantique, JavaScript progressif ; le site reste
  lisible et navigable sans JS.

## Contact

- `01 46 64 29 75`
- `01 48 66 71 85`
- `salomon.research@gmail.com`

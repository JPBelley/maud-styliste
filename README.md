# maudstyliste.ca — application Next.js

Reprise du site en **Next.js 16 (App Router, TypeScript)**, avec les pages construites
à partir de composants partagés et de modules de données.

Habillage : celui du site d'origine (`reference/site/`) — logo bitmap, pied de page pêche,
Lato + Kaushan Script, menu hamburger coulissant.
Contenu : celui du site d'origine, mot pour mot.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export statique dans out/
```

## Structure

```
app/
  layout.tsx                    <html>, fontes, métadonnées par défaut
  globals.css                   tout l'habillage
  (default)/
    layout.tsx                  ← en-tête + pied de page
    page.tsx                    accueil
    mes-services/page.tsx
    certificats-cadeaux/page.tsx
    forfaits/[slug]/page.tsx    une route pour les 5 fiches forfait
  contact/
    layout.tsx                  ← en-tête seul (la page Contact n'a pas de
    page.tsx                       pied de page dans la maquette d'origine)

components/
  SiteHeader.tsx    ← partagé — logo, hamburger, menu coulissant (client)
  SiteFooter.tsx    ← partagé — logo, coordonnées, réseaux (client)
  Logo.tsx          logo de l'en-tête
  SplitRow.tsx      rangée image / panneau gris, alternée
  Tile.tsx          tuile carrée du bandeau « Forfaits et tarifs »
  PageBanner.tsx    bandeau de titre de page
  Testimonials.tsx  carrousel de témoignages (client)
  AjaxForm.tsx      envoi de formulaire sans quitter la page (client)
  Icons.tsx         panier, œil, main, Facebook, Instagram

lib/
  site.ts       coordonnées et endpoints des formulaires
  nav.ts        éléments de navigation
  forfaits.ts   les 5 forfaits (points, durée, prix, boutons)
  content.ts    blocs de l'accueil et de « Mes services », à propos, tuiles, témoignages
```

**En-tête et pied de page sont montés une seule fois**, dans les gabarits : toutes les
pages en héritent. L'en-tête devient transparent sur l'accueil et le pied de page
n'affiche Instagram que là — tous deux le déduisent de `usePathname()`.

La page Contact vit hors du groupe `(default)` parce qu'elle n'a pas de pied de page
dans la maquette d'origine ; son propre gabarit ne monte que l'en-tête.

Ajouter un forfait = ajouter une entrée dans `lib/forfaits.ts`. La fiche, la carte du
catalogue, le sous-menu et la colonne du pied de page se mettent à jour ensemble, et
`generateStaticParams()` pré-rend la nouvelle page au build.

## Déploiement — GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit et publie
à chaque poussée sur `main`. Il n'y a rien à lancer à la main.

**À faire une seule fois**, dans le dépôt GitHub :
*Settings → Pages → Build and deployment → Source : **GitHub Actions***.
Sans ça le workflow échoue au dernier pas.

Pour un domaine propre : *Settings → Pages → Custom domain* → `maudstyliste.ca`,
puis faire pointer le DNS vers GitHub Pages. GitHub crée le fichier `CNAME` lui-même.

### Le basePath

Un site publié sur `username.github.io/<repo>/` n'est pas servi à la racine du domaine :
tous les liens et toutes les ressources doivent être préfixés. Le workflow récupère ce
préfixe auprès de `actions/configure-pages` et le passe au build via `PAGES_BASE_PATH` —
vide pour un domaine propre ou une *user page*, `/<repo>` pour une *project page*.
`next.config.mjs` en fait le `basePath` et l'`assetPrefix`.

**Piège** : `next/image` n'applique pas le `basePath` au `src` quand les images sont
`unoptimized` (le cas en export statique). Sans correction, aucune photo ne s'affiche
sur une project page. D'où `components/Img.tsx`, qui préfixe le `src` lui-même — c'est
le seul endroit du projet qui importe `next/image` directement, et **toutes les images
doivent passer par lui**.

Pour reproduire localement le cas project page :

```bash
PAGES_BASE_PATH=/mon-repo npm run build
mkdir -p /tmp/pages/mon-repo && cp -R out/* /tmp/pages/mon-repo/
(cd /tmp/pages && python3 -m http.server 4325)
# puis http://localhost:4325/mon-repo/
```

### Autres détails

* `output: 'export'` produit un `out/` entièrement statique — aucun serveur Node.
* `trailingSlash: true` donne des URLs en dossier (`/contact/`), ce que sert Pages.
* `public/.nojekyll` empêche Pages d'ignorer le dossier `_next/`
  (Jekyll saute les dossiers commençant par `_`).
* `404.html` est généré par l'export et repris automatiquement par Pages.

## Formulaires

Les deux formulaires pointent vers Formspree et sont envoyés en arrière-plan par
`AjaxForm`. **Étape manuelle :** remplacer `VOTRE_ID_CONTACT` et `VOTRE_ID_CERTIFICATS`
dans `lib/site.ts` par les identifiants des formulaires créés sur formspree.io.

* Le champ courriel s'appelle `email` : Formspree s'en sert pour le **Reply-To**.
* `_gotcha` est un champ piège anti-robots, ajouté par `AjaxForm`.
* Sans JavaScript le formulaire reste fonctionnel (POST classique, page de
  remerciement du service).

## Polices

`next/font/google` télécharge et auto-héberge Lato et Kaushan Script au build :
aucune requête vers Google au chargement, et pas de décalage de mise en page.

## D'où vient ce site

Il a été reconstruit à partir de captures d'écran pleine page de l'ancien
maudstyliste.ca, conservées dans `reference/captures/`.

## Méthode

* Le texte, la mise en page, les couleurs et les proportions sont écrits en HTML/CSS
  (les captures sont en 2× : toutes les mesures sont divisées par deux).
* Les photos sont **découpées** dans les captures aux frontières de section détectées
  automatiquement, puis référencées avec des balises `<img>`.
* Sur l'image d'en-tête, le titre « LA MODE UNE PASSION », le logo, le bouton menu et
  la flèche de défilement — incrustés dans la capture — ont été effacés par retouche
  afin que ces éléments soient de vrais éléments HTML. Un très léger fantôme reste
  visible sur la manche en dentelle.
* Les vignettes des quatre forfaits utilisent les photos propres des pages de forfait
  (les vignettes de l'accueil portaient leur libellé incrusté).

## Écarts connus par rapport aux captures

* **Deux blocs de texte de l'accueil** (« Une pensée pour nos créateurs d'ici » et
  « Choisir la bonne tenue… ») apparaissaient **vides** sur la capture de départ :
  leur contenu ne s'était pas affiché au moment de la prise de vue. Leur texte réel
  a depuis été fourni et intégré — l'accueil est complet.
* Le **pied de page de l'accueil** est lui aussi vide dans la capture (logo et
  coordonnées manquants) ; le pied de page complet des autres pages a été réutilisé.
* Les polices d'origine ne sont pas connues : Lato (texte) et Kaushan Script
  (signature) sont chargées depuis Google Fonts comme approximation.
* Les boutons « Réservez » pointent vers `#` : les URL de la boutique n'apparaissent
  pas dans les captures.
* Le sous-menu « Forfaits et tarif » a été rempli avec les cinq pages de forfait ;
  la capture du menu ouvert ne le montre que replié.

## Matériel de référence

```
reference/
  captures/     les captures pleine page de l'ancien site
  site/         la reconstruction statique en HTML/CSS (même habillage que l'app)
  new-design/   un design system alternatif, « Atelier Haute Minimal », non retenu
```

Rien de tout cela n'est utilisé au build — c'est de la documentation.

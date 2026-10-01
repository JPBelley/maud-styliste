export type Bouton = {
  icone: 'cart' | 'point';
  variante: 'btn--dark' | 'btn--muted btn--block';
  label: string;
  /**
   * Lien interne. Sans `href`, le bouton ouvre un courriel de réservation
   * vers l'adresse de `lib/site.ts`, avec `sujet` en objet.
   */
  href?: string;
  sujet?: string;
};

export type Forfait = {
  slug: string;
  /** Libellé court, utilisé dans les menus et le pied de page. */
  titre: string;
  /** Titre affiché en tête de fiche, tel qu'il apparaît sur le site d'origine. */
  titreAffiche: string;
  image: string;
  alt: string;
  points: string[];
  metas: string[];
  prix: string;
  boutons: Bouton[];
  addendum?: { titre: string; points: string[]; bouton: Bouton };
};

export const forfaits: Forfait[] = [
  {
    slug: 'profil-de-style',
    titre: 'Profil de style',
    titreAffiche: 'PROFIL DE STYLE',
    image: '/img/forfait-profil.jpg',
    alt: 'Mannequin de couturière portant un veston bordeaux et des colliers',
    points: [
      'Analyse de votre palette de couleurs;',
      'Détermination de votre morphologie;',
      "Conseils d'achats.",
    ],
    metas: ['*Groupe de 4 personnes et plus (75$/pers)', 'Durée : 1H00'],
    prix: 'Prix : 100$',
    boutons: [{ icone: 'cart', variante: 'btn--dark', label: 'Réservez Profil de Style', sujet: 'Réservation — Profil de style' }],
    addendum: {
      titre: 'Forfait à la minute :',
      points: [
        '1$/minute;',
        'Bloc de 60 minutes et plus disponible;',
        "Conditionnel à l'achat du forfait <em>Profil de style</em>.",
      ],
      bouton: {
        icone: 'cart',
        variante: 'btn--dark',
        label: 'Réservez Forfait à la minute',
        sujet: 'Réservation — Forfait à la minute',
      },
    },
  },
  {
    slug: 'analyse-et-tri-de-la-garde-robe',
    titre: 'Analyse et tri de la garde robe',
    titreAffiche: 'ANALYSE ET TRI DE LA GARDE ROBE',
    image: '/img/forfait-analyse.jpg',
    alt: 'Portant de vêtements noirs, blancs et rouges',
    points: [
      'Détermination de vos besoins, vos goûts, vos attentes et votre style de vie;',
      'Analyse de vos couleurs et de votre morphologie;',
      'Trucs et astuces pour avantager votre silhouette;',
      "Tri des vêtements et suggestions d'agencements;",
      "Liste de recommandations d'achats pour compléter les acquis.",
    ],
    metas: ['Durée : 3H00'],
    prix: 'Prix : 250$',
    boutons: [
      { icone: 'cart', variante: 'btn--dark', label: 'Réservez', sujet: 'Réservation — Analyse et tri de la garde robe' },
    ],
  },
  {
    slug: 'shopping-accompagne',
    titre: 'Shopping accompagné',
    titreAffiche: 'SHOPPING ACCOMPAGNÉ',
    image: '/img/forfait-accompagne.jpg',
    alt: 'Pile de foulards et vêtements colorés',
    points: [
      'Détermination de vos besoins, vos goûts, vos attentes,  votre style de vie et votre budget;',
      'Repérage en magasin réalisé par la styliste;',
      'Magasinage et essayage en compagnie de la styliste;',
      'Trucs et astuces pour avantager votre silhouette tout au long de la séance.',
    ],
    metas: ['Durée : 2H30'],
    prix: 'Prix : 250$',
    boutons: [
      { icone: 'cart', variante: 'btn--dark', label: 'Réservez', sujet: 'Réservation — Shopping accompagné' },
    ],
  },
  {
    slug: 'shopping-cle-en-main',
    titre: 'Shopping clé en main',
    titreAffiche: 'SHOPPING CLE EN MAIN',
    image: '/img/forfait-cle-en-main.jpg',
    alt: 'Souliers de velours bordeaux et jupe fleurie sur une table',
    points: [
      'Entrevue en personne dans le lieu de votre choix pour la prise de mesures et la détermination de vos besoins, vos goûts, vos attentes, votre style de vie et votre budget;',
      'Magasinage réalisé par la styliste;',
      'Essayage en privé;',
      "Conseils sur vos options d'agencement avec vos nouveaux vêtements.",
    ],
    metas: ['Durée : 3H00'],
    prix: 'Prix : 400$',
    boutons: [{ icone: 'cart', variante: 'btn--dark', label: 'Réservez', sujet: 'Réservation — Shopping clé en main' }],
  },
  {
    slug: 'forfait-combo',
    titre: 'Forfait combo',
    titreAffiche: 'FORFAIT COMBO',
    image: '/img/forfait-combo.jpg',
    alt: 'Rangée de cintres en bois avec vêtements imprimés',
    points: [
      'Détermination de vos besoins, vos goûts, vos attentes et votre style de vie;',
      'Analyse de vos couleurs et de votre morphologie;',
      "Tri rapide des vêtements et suggestions d'agencements;",
      'Magasinage et essayage en compagnie de la styliste;',
      'Trucs et astuces pour avantager votre silhouette tout au long de la séance.',
    ],
    metas: ['Durée : 5H00'],
    prix: 'Prix : 300$',
    boutons: [{ icone: 'cart', variante: 'btn--dark', label: 'Réservez', sujet: 'Réservation — Forfait combo' }],
  },
];

export const getForfait = (slug: string) => forfaits.find((f) => f.slug === slug);

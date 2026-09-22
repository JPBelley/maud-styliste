/** Contenu éditorial — repris mot pour mot du site d'origine. */

export type SplitBlock = {
  image: string;
  alt: string;
  titre: string;
  /** Titre en casse normale plutôt qu'en capitales espacées. */
  titrePlain?: boolean;
  paragraphes: string[];
  center?: boolean;
  note?: string;
  flip?: boolean;
  bouton?: { label: string; href: string };
  lien?: { label: string; href: string };
};

/** Les trois blocs de l'accueil. */
export const accueilBlocks: SplitBlock[] = [
  {
    image: '/img/home-rack-woman.jpg',
    alt: 'Maud devant un portant de vêtements et un mannequin de couturière',
    titre: 'Pourquoi faire appel à mes services?',
    titrePlain: true,
    center: true,
    paragraphes: [
      "Il y a plusieurs raisons de s'offrir les services d'une styliste personnelle. Découvrez-les !",
    ],
    bouton: { label: 'Cliquer ici', href: '/mes-services' },
  },
  {
    image: '/img/home-rack-dark.jpg',
    alt: 'Vêtements sombres suspendus à un portant',
    titre: "Une pensée pour nos créateurs d'ici",
    center: true,
    flip: true,
    paragraphes: [
      "Les designers québécois sont de plus en plus nombreux et l'offre de ces derniers est hyper variée.  Si vous êtes intéressés, je m'engage à vous faire découvrir des joyaux de la mode québécoise: des boutiques indépendantes aux accessoires et vêtements fabriqués ici!",
    ],
  },
  {
    image: '/img/home-homme.jpg',
    alt: 'Homme en gilet de complet devant un portant de chemises',
    titre: 'Stylisme pour hommes',
    center: true,
    paragraphes: [
      "Messieurs, ne vous sentez pas mis à l'écart, une section vous sera consacrée sous peu! En attendant, je vous propose mes services à un taux préférentiel si vous souhaitez tenter l'expérience et m'aider à parfaire mon portfolio!",
    ],
  },
];

/** Les cinq blocs de la page « Mes services ». */
export const servicesBlocks: SplitBlock[] = [
  {
    image: '/img/svc-garde-robe.jpg',
    alt: 'Maud triant une garde-robe à domicile',
    titre: 'Augmenter de plus de 50% le potentiel de votre garde-robe lors de ma visite à domicile!',
    paragraphes: [
      "Équilibrer votre garde-robe, la rendre polyvalente et fonctionnelle, voilà mes objectifs lors de ma visite à votre domicile! L'analyse de votre garde-robe me permet d'établir avec vous une liste de vêtements de base vous permettant de réaliser des agencements.",
      "J'observe avec vous vos habitudes de magasinage et je vous suggère d'autres boutiques ou de nouvelles façons de magasiner. De cette façon, vous épargnez du temps et de l'argent en évitant d'acheter les mêmes items à répétition. Je vous conseille sur les coupes de vêtements, les couleurs ainsi que les accessoires que vous devriez choisir selon l'analyse de votre morphologie ainsi que de votre palette de couleur.",
    ],
    note: "Les vêtements et accessoires constituent un poste de dépense important. Soit de 4 % à 10 % du revenu annuel des ménages!",
    lien: {
      label: 'Consultez le forfait Analyse et tri de Garde Robe',
      href: '/forfaits/analyse-et-tri-de-la-garde-robe',
    },
  },
  {
    image: '/img/svc-cintres.jpg',
    alt: 'Cintres en bois et vêtements suspendus',
    titre: "Palliez au fameux adage: je n'ai rien à porter!",
    flip: true,
    paragraphes: [
      "Gagner du temps chaque jour en évitant l'éternelle question « Qu'est-ce que je porte aujourd'hui? ». Votre styliste se charge de coordonner vos nouveaux achats à votre garde-robe actuelle. Fini les casse-têtes! Ce service est accessible à toutes les femmes qui désirent obtenir des conseils sur la manière de se vêtir en plus d'être à l'avant-garde des tendances et se sentir unique. Encore une fois, je vous conseille sur les coupes de vêtements, les couleurs ainsi que les accessoires que vous devriez choisir selon l'analyse de votre morphologie ainsi que de votre palette de couleur.",
    ],
    lien: {
      label: 'Consultez le forfait Combo Analyse de la garde robe et magasinage',
      href: '/forfaits/forfait-combo',
    },
  },
  {
    image: '/img/svc-pile.jpg',
    alt: 'Pile de foulards et vêtements colorés',
    titre: 'Vous désirez repartir à neuf!',
    paragraphes: [
      "Que vous soyez une jeune professionnelle nouvellement sur le marché du travail, nouvellement maman ou que vous ayez tout simplement envie de renouveler votre style, le forfait magasinage est tout indiqué pour vous! Vous maximiserez votre temps, si précieux, en essayant les vêtements présélectionnés selon l'entrevue réalisée au préalable. De plus, les conseils prodigués lors de la séance de magasinage vous permettront de connaître plusieurs trucs et astuces afin d'avantager votre silhouette!",
    ],
    lien: {
      label: 'Consultez le forfait Magasinage Accompagné',
      href: '/forfaits/shopping-accompagne',
    },
  },
  {
    image: '/img/svc-souliers.jpg',
    alt: 'Souliers de velours et jupe fleurie dans une boutique',
    titre: 'Clé en main!',
    flip: true,
    paragraphes: [
      "Si vous disposez de peu de temps et que vous avez horreur des centres d'achats, des salles d'essayage et des présentoirs de vêtements qui n'en finissent plus, le forfait de magasinage clé en main vous correspond.",
    ],
    lien: { label: 'Consultez le forfait Clé en Main', href: '/forfaits/shopping-cle-en-main' },
  },
  {
    image: '/img/svc-mannequin.jpg',
    alt: 'Mannequin de couturière portant un veston bordeaux',
    titre: 'Choisir la bonne tenue pour chaque occasion!',
    paragraphes: [
      "Vous désirez faire bonne impression lors d'une entrevue, d'un gala, d'une présentation d'affaires ou de tout autre événement qui vous tient à cœur, vous disposez maintenant d'une conseillère personnelle. Non seulement, vous pourrez bénéficier de conseils mode à portée de main, mais aussi de ma connaissance des codes éthiques, des notions d'image et d'esthétisme.",
    ],
    lien: {
      label: 'Consultez le forfait Profil de Style et stylisme à la minute',
      href: '/forfaits/profil-de-style',
    },
  },
];

export const temoignages = ["À l'écoute des gens, super service !!!! Cathy"];

export const aPropos = [
  "Mon intérêt pour tout ce qui touche à la mode, à l'esthétisme, aux vêtements et à l'art de magasiner n'est plus un secret pour personne! C'est d'ailleurs en tant que styliste de mode personnelle que j'ai choisi de vivre ma passion pour ce domaine.",
  "J'aime travailler à créer des looks uniques, à partager mes trucs et astuces mode, et ce, en respect de la personnalité de chaque personne, de sa morphologie ainsi que de sa beauté naturelle!  Chaque tenue personnalisée est choisie avec le souci du détail, en respect des besoins et des désirs de mes clients.  Selon moi, le style de chaque personne fait partie de ce qui lui procure son unicité et son authenticité!",
];

/** Les quatre tuiles de l'accueil. */
export const tuiles = [
  { href: '/forfaits/profil-de-style', src: '/img/tile-profil.jpg', label: '1-PROFIL DE STYLE', alt: 'Mannequin de couturière portant un veston bordeaux' },
  { href: '/forfaits/analyse-et-tri-de-la-garde-robe', src: '/img/tile-analyse.jpg', label: '2- ANALYSE ET TRI DE GARDE ROBE', alt: 'Portant de vêtements noirs et blancs sur cintres' },
  { href: '/forfaits/shopping-accompagne', src: '/img/tile-accompagne.jpg', label: '3- SHOPPING ACCOMPAGNÉ', alt: 'Pile de vêtements colorés pliés' },
  { href: '/forfaits/shopping-cle-en-main', src: '/img/tile-cle-en-main.jpg', label: '4- SHOPPING CLÉ EN MAIN', alt: 'Souliers et jupe fleurie sur une table de boutique' },
];

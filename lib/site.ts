export const site = {
  name: 'Maud Berthelot',
  role: 'Styliste personnelle',
  phone: '514-974-3773',
  phoneHref: 'tel:+15149743773',
  email: 'infomaudstyliste@gmail.com',
  city: 'Montréal, QC',
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  /* Remplacer par les identifiants des formulaires créés sur formspree.io */
  forms: {
    contact: 'https://formspree.io/f/VOTRE_ID_CONTACT',
    certificats: 'https://formspree.io/f/VOTRE_ID_CERTIFICATS',
  },
} as const;

/** Lien d'écriture avec objet pré-rempli, pour les boutons de réservation. */
export const mailto = (sujet: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(sujet)}`;

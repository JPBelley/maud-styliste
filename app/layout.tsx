import type { Metadata } from 'next';
import { Lato, Kaushan_Script } from 'next/font/google';
import './globals.css';

// next/font télécharge et auto-héberge les fontes au build :
// aucune requête vers Google au chargement de la page.
const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const script = Kaushan_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://maudstyliste.ca'),
  title: {
    default: 'Maud — Styliste personnelle | La mode une passion',
    template: '%s | Maud — Styliste personnelle',
  },
  description:
    'Styliste personnelle à Montréal : profil de style, analyse et tri de garde-robe, magasinage accompagné et clé en main.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${lato.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}


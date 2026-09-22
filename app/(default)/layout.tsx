import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

/**
 * Gabarit courant : en-tête + pied de page.
 * La page Contact vit hors de ce groupe parce qu'elle n'a pas de pied de page
 * dans la maquette d'origine (voir app/contact/layout.tsx).
 */
export default function DefaultLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

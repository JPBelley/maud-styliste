import SiteHeader from '@/components/SiteHeader';

/** La page Contact se termine sur ses coordonnées : pas de pied de page pêche. */
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
    </>
  );
}

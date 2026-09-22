'use client';

import Img from '@/components/Img';
import { usePathname } from 'next/navigation';
import { Facebook, Instagram } from './Icons';
import { site } from '@/lib/site';

export default function SiteFooter() {
  // Le site d'origine n'affiche Instagram que sur l'accueil.
  const withInstagram = usePathname() === '/';

  return (
    <footer className="site-footer">
      <Img
        className="footer-logo"
        src="/img/logo-footer.png"
        alt="Maud — styliste personnelle"
        width={540}
        height={250}
      />
      <address>
        {site.name}
        <br />
        <a href={site.phoneHref}>{site.phone}</a>
        <br />
        Montréal
      </address>
      <div className="socials">
        <a href={site.facebook} target="_blank" rel="noopener" aria-label="Facebook">
          <Facebook />
        </a>
        {withInstagram ? (
          <a href={site.instagram} target="_blank" rel="noopener" aria-label="Instagram">
            <Instagram />
          </a>
        ) : null}
      </div>
    </footer>
  );
}

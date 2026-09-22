'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { mainNav } from '@/lib/nav';
import { forfaits } from '@/lib/forfaits';
import { site } from '@/lib/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  // Sur l'accueil l'en-tête se pose par-dessus la photo pleine hauteur.
  const transparent = pathname === '/';

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <header className={`site-header${transparent ? ' is-transparent' : ''}`}>
        <div className="wrap">
          <Logo />
          <button
            className="nav-toggle"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`nav-backdrop${open ? ' is-open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <nav className={`main-nav${open ? ' is-open' : ''}`} id="menu" aria-label="Menu principal">
        <button className="nav-close" aria-label="Fermer le menu" onClick={() => setOpen(false)}>
          &times;
        </button>
        <ul>
          <li>
            <Link href="/">Accueil</Link>
          </li>
          <li className={`has-sub${subOpen ? ' is-open' : ''}`}>
            <button
              className="sub-toggle"
              aria-expanded={subOpen}
              onClick={() => setSubOpen((v) => !v)}
            >
              Forfaits et tarif
            </button>
            <ul className="sub">
              {forfaits.map((f) => (
                <li key={f.slug}>
                  <Link href={`/forfaits/${f.slug}`}>{f.titre}</Link>
                </li>
              ))}
            </ul>
          </li>
          {mainNav
            .filter((i) => i.href !== '/')
            .map(({ href, label }) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          <li>
            <a href={site.facebook} target="_blank" rel="noopener">
              Facebook
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}

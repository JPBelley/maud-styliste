import type { Metadata } from 'next';
import Img from '@/components/Img';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Cart, Point } from '@/components/Icons';
import { forfaits, getForfait, type Bouton } from '@/lib/forfaits';
import { mailto } from '@/lib/site';

type Params = { slug: string };

/** Les cinq fiches sont pré-rendues au build depuis lib/forfaits.ts. */
export function generateStaticParams(): Params[] {
  return forfaits.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = getForfait(slug);
  if (!f) return {};
  return { title: f.titre, description: `${f.titre} — ${f.metas.join(', ')}. ${f.prix}.` };
}

function BoutonForfait({ b, titre }: { b: Bouton; titre: string }) {
  const contenu = (
    <>
      {b.icone === 'cart' ? <Cart /> : <Point />} {b.label}
    </>
  );

  // Lien interne vers une autre fiche…
  if (b.href) {
    return (
      <Link className={`btn ${b.variante}`} href={b.href}>
        {contenu}
      </Link>
    );
  }

  // …sinon on ouvre un courriel de réservation, objet pré-rempli.
  return (
    <a className={`btn ${b.variante}`} href={mailto(b.sujet ?? `Réservation — ${titre}`)}>
      {contenu}
    </a>
  );
}

export default async function FicheForfait({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const f = getForfait(slug);
  if (!f) notFound();

  return (
    <>
      <div style={{ height: 'var(--header-h)' }} />

      <section className="forfait">
        <figure>
          <Img src={f.image} alt={f.alt} width={1440} height={1589} priority />
        </figure>

        <div className="detail">
          <h1>{f.titreAffiche}</h1>

          <ul>
            {f.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>

          {f.metas.map((m) => (
            <p key={m} className="meta">
              {m}
            </p>
          ))}
          <p className="price">{f.prix}</p>

          <div className="cta">
            {f.boutons.map((b) => (
              <BoutonForfait key={b.label} b={b} titre={f.titre} />
            ))}
          </div>

          {f.addendum ? (
            <>
              <hr />
              <h2>{f.addendum.titre}</h2>
              <ul>
                {f.addendum.points.map((p) => (
                  <li key={p} dangerouslySetInnerHTML={{ __html: p }} />
                ))}
              </ul>
              <div className="cta">
                <BoutonForfait b={f.addendum.bouton} titre={f.titre} />
              </div>
            </>
          ) : null}
        </div>
      </section>
    </>
  );
}

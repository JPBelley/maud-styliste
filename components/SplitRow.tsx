import Img from '@/components/Img';
import Link from 'next/link';
import { Eye } from './Icons';
import type { SplitBlock } from '@/lib/content';

/**
 * Rangée image / panneau gris, alternée — le motif structurant du site.
 * `flip` place l'image à droite.
 */
export default function SplitRow({
  block,
  soft = false,
}: {
  block: SplitBlock;
  soft?: boolean;
}) {
  const { image, alt, titre, titrePlain, paragraphes, center, note, flip, bouton, lien } = block;

  return (
    <section className={`split${flip ? ' split--flip' : ''}`}>
      <figure>
        <Img src={image} alt={alt} width={1440} height={1322} />
      </figure>

      <div className={`panel${soft ? ' panel--soft' : ''}`}>
        <h3 className={titrePlain ? 'plain' : undefined}>{titre}</h3>

        {paragraphes.map((p) => (
          <p key={p.slice(0, 40)} className={center ? 'center' : undefined}>
            {p}
          </p>
        ))}

        {note ? (
          <p>
            <strong>
              <em>{note}</em>
            </strong>
          </p>
        ) : null}

        {bouton ? (
          <Link className="btn" href={bouton.href}>
            {bouton.label}
          </Link>
        ) : null}

        {lien ? (
          <Link className="btn btn--fill" href={lien.href}>
            <Eye /> {lien.label}
          </Link>
        ) : null}
      </div>
    </section>
  );
}

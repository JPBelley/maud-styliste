import type { Metadata } from 'next';
import SplitRow from '@/components/SplitRow';
import { servicesBlocks } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Mes services',
  description:
    "Analyse de garde-robe, magasinage accompagné, clé en main : les services d'une styliste personnelle à Montréal.",
};

export default function MesServices() {
  return (
    <>
      <div style={{ height: 'var(--header-h)' }} />

      <section className="pull-quote">
        <div className="wrap">
          <div className="box">
            <span className="mark" aria-hidden="true">
              &ldquo;
            </span>
            <p>
              Mes objectifs sont de vous donner confiance et de vous faire rayonner!
              <br />
              Tout le monde veut faire bonne impression!
            </p>
          </div>
        </div>
      </section>

      {servicesBlocks.map((block) => (
        <SplitRow key={block.titre} block={block} soft />
      ))}
    </>
  );
}

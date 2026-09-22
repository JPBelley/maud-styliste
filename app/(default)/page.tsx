import Img from '@/components/Img';
import Link from 'next/link';
import SplitRow from '@/components/SplitRow';
import Tile from '@/components/Tile';
import Testimonials from '@/components/Testimonials';
import { accueilBlocks, aPropos, tuiles } from '@/lib/content';

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <Img
          src="/img/hero.jpg"
          alt="Femme portant un chapeau feutre et une blouse en dentelle devant un mur bleu"
          width={2880}
          height={1432}
          priority
        />
        <h1>LA MODE UNE PASSION</h1>
        <Link className="scroll-dot" href="#a-propos" aria-label="Aller à la section À propos" />
      </section>

      <section className="section apropos" id="a-propos">
        <div className="wrap">
          <h2 className="section-title">À PROPOS</h2>
          <div className="cols">
            <div>
              {aPropos.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
              <p className="signature">Maud Berthelot</p>
              <p className="role">styliste personelle</p>
            </div>
            <figure>
              <Img
                src="/img/apropos-maud.jpg"
                alt="Maud Berthelot en tailleur rouge, assise sur un tabouret"
                width={700}
                height={1430}
              />
            </figure>
          </div>
          <Link
            className="scroll-dot scroll-dot--flow"
            href="#forfaits"
            aria-label="Aller aux forfaits"
          />
        </div>
      </section>

      <section className="section" id="forfaits" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <h2 className="section-title section-title--center">FORFAITS ET TARIFS</h2>
          <p className="section-sub">*Forfait à la minute exclusif au profil de style*</p>
        </div>
      </section>

      <div className="tiles">
        {tuiles.map((t) => (
          <Tile key={t.href} {...t} />
        ))}
      </div>

      {accueilBlocks.map((block) => (
        <SplitRow key={block.titre} block={block} />
      ))}

      <Testimonials />
    </>
  );
}

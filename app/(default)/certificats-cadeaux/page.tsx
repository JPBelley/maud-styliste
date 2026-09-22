import type { Metadata } from 'next';
import Img from '@/components/Img';
import PageBanner from '@/components/PageBanner';
import AjaxForm from '@/components/AjaxForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Certificats cadeaux',
  description: 'Offrez un certificat cadeau pour une séance de stylisme personnel à Montréal.',
};

export default function CertificatsCadeaux() {
  return (
    <>
      <PageBanner titre="Certificats cadeaux" crumbs="Accueil / Certificats cadeaux" />

      <div style={{ height: 50 }} />

      <section className="form-section">
        <div className="split">
          <figure>
            <Img
              src="/img/certificats.jpg"
              alt="Maud souriante devant un portant de vêtements"
              width={1440}
              height={1629}
            />
          </figure>

          <div className="panel panel--soft">
            <AjaxForm
              action={site.forms.certificats}
              subject="Certificat cadeau — maudstyliste.ca"
            >
              <div className="field">
                <label>
                  Nom <span className="req">*</span>
                </label>
                <div className="name-grid">
                  <div>
                    <input type="text" name="prenom" required />
                    <span className="hint">Prénom</span>
                  </div>
                  <div>
                    <input type="text" name="nom" required />
                    <span className="hint">Nom</span>
                  </div>
                </div>
              </div>

              <div className="field">
                <label htmlFor="tel">
                  Numéro de Téléphone <span className="req">*</span>
                </label>
                <input className="half" id="tel" type="tel" name="telephone" required />
              </div>

              {/* Le champ doit s'appeler « email » : Formspree s'en sert pour le Reply-To. */}
              <div className="field">
                <label htmlFor="courriel">
                  Adresse courriel <span className="req">*</span>
                </label>
                <input className="two-third" id="courriel" type="email" name="email" required />
              </div>

              <div className="field">
                <label htmlFor="destinataire">Inscrire le nom du destinataire</label>
                <input className="two-third" id="destinataire" type="text" name="destinataire" />
              </div>

              <div className="field">
                <label>Choisir le montant désiré</label>
                {['50', '100', '150'].map((m) => (
                  <label key={m} className="radio">
                    <input type="radio" name="montant" value={m} /> {m}$
                  </label>
                ))}
              </div>

              <div className="field">
                <label htmlFor="message">
                  Message <span className="req">*</span>
                </label>
                <textarea id="message" name="message" required />
              </div>
            </AjaxForm>
          </div>
        </div>
      </section>
    </>
  );
}

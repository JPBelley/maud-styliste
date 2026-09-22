import type { Metadata } from 'next';
import PageBanner from '@/components/PageBanner';
import AjaxForm from '@/components/AjaxForm';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Écrivez-moi pour une consultation de stylisme personnel à Montréal.',
};

export default function Contact() {
  return (
    <>
      <PageBanner titre="Contact" peach />

      <AjaxForm className="contact-form" action={site.forms.contact} submitClassName="">
        <div className="row">
          <input type="text" name="nom" placeholder="Votre nom" aria-label="Votre nom" required />
          <input
            type="tel"
            name="telephone"
            placeholder="Votre téléphone"
            aria-label="Votre téléphone"
          />
          {/* Le champ doit s'appeler « email » : Formspree s'en sert pour le Reply-To. */}
          <input
            type="email"
            name="email"
            placeholder="Votre courriel"
            aria-label="Votre courriel"
            required
          />
        </div>
        <textarea name="message" placeholder="Votre message" aria-label="Votre message" required />
      </AjaxForm>

      <div className="contact-coords">
        <span>{site.name}</span>
        <span>
          <a href={site.phoneHref}>{site.phone}</a>
        </span>
        <span>Montréal</span>
      </div>
    </>
  );
}

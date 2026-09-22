'use client';

import { useState, type FormEvent, type ReactNode } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Enveloppe de formulaire : envoi en arrière-plan pour que le visiteur ne
 * quitte pas la page. Sans JavaScript le formulaire reste fonctionnel — le
 * navigateur fait un POST classique et le service affiche sa page de
 * remerciement.
 */
export default function AjaxForm({
  action,
  subject,
  className,
  submitClassName = 'submit',
  submitLabel = 'Envoyer',
  children,
}: {
  action: string;
  subject?: string;
  className?: string;
  submitClassName?: string;
  submitLabel?: string;
  children: ReactNode;
}) {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className={className}>
        <p className="form-ok" role="status">
          Merci&nbsp;! Votre message a bien été envoyé.
        </p>
      </div>
    );
  }

  return (
    <form className={className} action={action} method="post" onSubmit={onSubmit}>
      {subject ? <input type="hidden" name="_subject" value={subject} /> : null}
      {children}

      {/* Champ piège : invisible pour les humains, rempli par les robots. */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      <button className={submitClassName} type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi…' : submitLabel}
      </button>

      {status === 'error' ? (
        <p className="form-error" role="alert">
          L&apos;envoi a échoué. Écrivez-moi au 514-974-3773.
        </p>
      ) : null}
    </form>
  );
}

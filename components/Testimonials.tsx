'use client';

import { useState } from 'react';
import { temoignages } from '@/lib/content';

export default function Testimonials() {
  const [i, setI] = useState(0);
  const total = temoignages.length;
  const go = (n: number) => setI(((n % total) + total) % total);

  return (
    <section className="testimonials">
      <div className="slider-nav">
        <button onClick={() => go(i - 1)} aria-label="Témoignage précédent">
          &lsaquo;
        </button>
        <button onClick={() => go(i + 1)} aria-label="Témoignage suivant">
          &rsaquo;
        </button>
      </div>
      <div className="quote-row">
        <span className="mark" aria-hidden="true">
          &ldquo;
        </span>
        <div className="slides">
          <blockquote>{temoignages[i]}</blockquote>
        </div>
        <span className="mark" aria-hidden="true">
          &rdquo;
        </span>
      </div>
    </section>
  );
}

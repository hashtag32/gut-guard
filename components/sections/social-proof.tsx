'use client'

import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Luca, Kraftsport',
    text: 'Wirkt wie eine Marke, die man gern offen im Regal stehen hat. Warm, hochwertig und nicht wie ein klassisches Supplement.',
  },
  {
    name: 'Miriam, Hybrid Athlete',
    text: 'Die Produktseite fühlt sich eher wie Health-Tech als wie Fitness-Marketing an. Genau das schafft Vertrauen.',
  },
  {
    name: 'Deniz, Coach',
    text: 'Klares Nutzenversprechen, starke Bildsprache und ein Checkout ohne Reibung. Sehr premium umgesetzt.',
  },
]

export function SocialProof() {
  return (
    <section id="bewertungen" className="section-space bg-[#eadfce]">
      <div className="site-shell">
        <div className="space-y-5 text-center">
          <span className="eyebrow">Reviews</span>
          <h2 className="mx-auto section-heading max-w-4xl">
            Vertrauen entsteht durch Tonalität, Produktfokus und eine ruhige
            visuelle Sprache.
          </h2>
          <p className="mx-auto section-copy">
            Keine aggressiven Claims. Keine laute Conversion-Optik. Nur ein
            sorgfältig gebautes DTC-Erlebnis.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="premium-card overflow-hidden p-3">
            <img
              src="/images/florea-lifestyle.png"
              alt="Lifestyle-Szene mit Floréa"
              className="h-full w-full rounded-[1.75rem] object-cover"
            />
          </div>
          <div className="grid gap-5">
          {reviews.map((review, index) => (
            <article
              key={review.name}
              className="premium-card p-8"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="flex gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-6 text-lg leading-8 text-secondary-foreground">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {review.name}
              </p>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}

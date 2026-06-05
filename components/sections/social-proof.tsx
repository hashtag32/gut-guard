'use client'

import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Maximilian K.',
    rating: 5,
    text: 'Seit ich GutGuard nehme, fühle ich mich nach meinem morgendlichen Shake viel wohler. Absolute Empfehlung!',
  },
  {
    name: 'Sarah M.',
    rating: 5,
    text: 'Endlich eine Lösung, die in meinen Alltag passt. Einfach eine Kapsel und gut.',
  },
  {
    name: 'Jonas B.',
    rating: 5,
    text: 'Als jemand, der täglich Protein trinkt, war das genau das, was ich gesucht habe. Top Qualität.',
  },
]

export function SocialProof() {
  return (
    <section className="py-24 md:py-32 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-6">
          Das sagen unsere Kunden
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          Tausende Menschen vertrauen bereits auf GutGuard für ihr tägliches Wohlbefinden.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl bg-background shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-foreground" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="font-medium">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

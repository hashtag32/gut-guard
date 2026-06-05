'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Für wen ist Floréa gedacht?',
    answer:
      'Für Menschen, die regelmässig Proteinshakes trinken und eine reduzierte, vertrauenswürdige Nahrungsergänzung in ihre tägliche Routine integrieren möchten.',
  },
  {
    question: 'Wie wird das Produkt in den Alltag eingebaut?',
    answer:
      'Die Positionierung ist bewusst einfach gehalten: eine tägliche Kapsel, klar kommuniziert und ohne komplizierte Einnahme-Rituale.',
  },
  {
    question: 'Warum wirkt die Marke so minimalistisch?',
    answer:
      'Die visuelle Identität folgt Apple-inspirierter Klarheit: grosse Typografie, viel Weissraum, reduzierter Einsatz von Farbe und Fokus auf Vertrauen statt Lautstärke.',
  },
  {
    question: 'Ist die Seite für mobile Nutzer optimiert?',
    answer:
      'Ja. Navigation, Karten, Produktblöcke, Cart und Checkout sind auf kleine Screens genauso bewusst gestaltet wie auf Desktop.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-space">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-heading max-w-2xl">
              Klar formulierte Antworten für eine Marke, die auf Wohlgefühl und Einfachheit setzt.
            </h2>
            <p className="section-copy">
              Die FAQ übernimmt dieselbe Haltung wie das restliche Erlebnis:
              ruhig, direkt und hochwertig.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={faq.question}
                  className="premium-card overflow-hidden rounded-[1.75rem]"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg leading-7 text-foreground">{faq.question}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-7 text-muted-foreground sm:px-7">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

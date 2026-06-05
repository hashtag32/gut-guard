'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'Was ist GutGuard?',
    answer: 'GutGuard ist ein Nahrungsergänzungsmittel mit natürlichem Oreganoöl in Kapselform. Es wurde speziell für Menschen entwickelt, die regelmäßig Proteinshakes trinken und eine angenehme Verdauung unterstützen möchten.',
  },
  {
    question: 'Wann sollte ich GutGuard einnehmen?',
    answer: 'Wir empfehlen die Einnahme einer Kapsel täglich, idealerweise zusammen mit einer Mahlzeit oder deinem Proteinshake. Die regelmäßige Einnahme unterstützt ein angenehmes Bauchgefühl.',
  },
  {
    question: 'Kann ich es täglich verwenden?',
    answer: 'Ja, GutGuard ist für die tägliche Einnahme konzipiert. Die natürlichen Inhaltsstoffe machen es ideal für die Integration in deine tägliche Routine.',
  },
  {
    question: 'Woraus besteht GutGuard?',
    answer: 'GutGuard enthält hochwertiges, natürliches Oreganoöl in einer leicht zu schluckenden Kapsel. Wir verwenden ausschließlich sorgfältig ausgewählte Inhaltsstoffe.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-16">
          Häufige Fragen
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="font-medium text-lg">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-200 ${
                  openIndex === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { Dumbbell, Leaf, ShieldPlus, Sparkles } from 'lucide-react'

const pillars = [
  {
    icon: Leaf,
    title: 'Oregano-inspirierter Gesundheitsfokus',
    description:
      'Die visuelle Sprache und Produktidee bleiben nah an Natürlichkeit, ohne in Esoterik abzudriften.',
  },
  {
    icon: ShieldPlus,
    title: 'Vertrauenswürdige Premium-Anmutung',
    description:
      'Warme Neutrals, Espresso-Tiefe und kontrollierte Goldakzente kommunizieren Ruhe, Qualität und Klarheit.',
  },
  {
    icon: Sparkles,
    title: 'Minimalistisch wie eine gute Routine',
    description:
      'Wenig Ablenkung, viel Weissraum und elegante Hierarchien machen jede Interaktion leicht verständlich.',
  },
  {
    icon: Dumbbell,
    title: 'Gemacht für aktive Menschen',
    description:
      'Die Marke spricht Menschen an, die sich zwischen Gym, Arbeit und Alltag auf zuverlässige Gewohnheiten verlassen.',
  },
]

export function SolutionSection() {
  return (
    <section id="vorteile" className="section-space bg-[#221815] text-[#f9f4ec]">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="space-y-5">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-white/60">
              Benefits
            </span>
            <h2 className="section-heading max-w-2xl">
              Premium Supplement Brand, ohne den typischen Supplement-Look.
            </h2>
            <p className="max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              Floréa verbindet Fitness, wissenschaftliche Klarheit und
              editorial inspirierte Reduktion zu einer Oberfläche, die Vertrauen
              ohne Übertreibung aufbaut.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-7 backdrop-blur"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#d4b072]">
                  <pillar.icon className="size-5" />
                </div>
                <h3 className="mt-6 text-xl text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

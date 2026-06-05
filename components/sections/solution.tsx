'use client'

import { Leaf, Pill, Dumbbell } from 'lucide-react'

const solutions = [
  {
    icon: Leaf,
    title: 'Natürliches Oreganoöl',
    description: 'Hochwertige Inhaltsstoffe aus der Natur für dein Wohlbefinden.',
  },
  {
    icon: Pill,
    title: 'Einfach 1 Kapsel täglich',
    description: 'Unkompliziert in deine tägliche Routine integrierbar.',
  },
  {
    icon: Dumbbell,
    title: 'Perfekt für Fitness und Alltag',
    description: 'Entwickelt für alle, die aktiv leben und auf sich achten.',
  },
]

export function SolutionSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-foreground text-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-6">
          Entwickelt für deine Routine
        </h2>
        <p className="text-center text-background/70 max-w-2xl mx-auto mb-16">
          GutGuard unterstützt eine angenehme Verdauung - ideal für den Alltag von Proteinshake-Trinkern.
        </p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-background/5 hover:bg-background/10 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-background/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <solution.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-medium mb-3">{solution.title}</h3>
              <p className="text-background/70 leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

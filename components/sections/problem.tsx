'use client'

import { Coffee, Frown, AlertCircle } from 'lucide-react'

const problems = [
  {
    icon: Coffee,
    title: 'Proteinshake am Morgen',
    description: 'Du startest fit in den Tag mit deinem Shake.',
  },
  {
    icon: AlertCircle,
    title: 'Völlegefühl im Alltag',
    description: 'Doch dann macht sich ein unangenehmes Gefühl breit.',
  },
  {
    icon: Frown,
    title: 'Unangenehmes Bauchgefühl',
    description: 'Blähungen und Unwohlsein begleiten dich durch den Tag.',
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-16">
          Kennst du das?
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group p-8 rounded-3xl bg-muted/50 hover:bg-muted transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <problem.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-medium mb-3">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

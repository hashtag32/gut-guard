'use client'

import { Activity, CircleAlert, FlaskConical, ShieldCheck } from 'lucide-react'

const painPoints = [
  {
    icon: Activity,
    title: 'Trainingsfokus statt Bauchthema',
    description:
      'Wenn dein Ernährungsplan präzise ist, sollte sich dein Tagesgefühl genauso präzise anfühlen.',
  },
  {
    icon: CircleAlert,
    title: 'Proteinroutinen haben Nebenwirkungen',
    description:
      'Regelmässige Shakes gehören für viele dazu. Das Wohlbefinden danach nicht immer.',
  },
  {
    icon: FlaskConical,
    title: 'Science-first statt Lautsprecher-Marketing',
    description:
      'GutGuard kommuniziert bewusst reduziert: klare Formel, klarer Nutzen, klares Ritual.',
  },
  {
    icon: ShieldCheck,
    title: 'Vertrauen entsteht durch Einfachheit',
    description:
      'Weniger Reiz. Mehr Ruhe. Eine Kapsel, die sich in moderne Gesundheitsroutinen einfügt.',
  },
]

export function ProblemSection() {
  return (
    <section id="wirkung" className="section-space">
      <div className="site-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <div className="space-y-5">
            <span className="eyebrow">Weshalb GutGuard</span>
            <h2 className="section-heading">
              Entwickelt für Menschen, die Leistung ernst nehmen und Reibung
              minimieren wollen.
            </h2>
          </div>
          <p className="section-copy">
            Die Marke folgt derselben Logik wie deine Routine: weniger
            Komplexität, mehr Verlässlichkeit. Premium bedeutet hier nicht
            laut, sondern durchdacht.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {painPoints.map((item, index) => (
            <article
              key={item.title}
              className="premium-card animate-fade-up p-7"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-accent">
                <item.icon className="size-5" />
              </div>
              <h3 className="mt-6 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

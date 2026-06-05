'use client'

import { ArrowRight, ChevronDown } from 'lucide-react'

import { Button } from '@/components/ui/button'

export function HeroSection() {
  const scrollToProduct = () => {
    document.getElementById('produkt')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToInfo = () => {
    document.getElementById('wirkung')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36">
      <div className="site-shell">
        <div className="grid items-center gap-14 pb-12 lg:min-h-[calc(100vh-8rem)] lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          <div className="space-y-8 animate-fade-up">
            <span className="eyebrow">
              Floréa Daily fuer moderne Protein-Routinen
            </span>

            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl leading-[0.95] sm:text-6xl lg:text-8xl">
                Protein rein.
                <br />
                Wohlfühlen bleibt.
              </h1>
              <p className="section-copy max-w-xl">
                Floréa verbindet funktionale Supplement-Routine mit einer warmen,
                hochwertigen Markenwelt, die sich ruhig und selbstverständlich anfühlt.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={scrollToProduct} size="lg" className="min-w-[12rem]">
                Jetzt bestellen
                <ArrowRight className="size-4" />
              </Button>
              <Button
                onClick={scrollToInfo}
                variant="outline"
                size="lg"
                className="min-w-[12rem]"
              >
                Mehr erfahren
              </Button>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {[
                ['1 Kapsel', 'pro Tag in deiner Routine'],
                ['60 Kapseln', 'in jeder Packung'],
                ['Floréa Look', 'warm, clean und premium inszeniert'],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-[1.75rem] border border-border/80 bg-white/65 p-5">
                  <p className="text-lg font-semibold text-foreground">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in-soft">
            <div className="absolute inset-x-10 top-8 h-[80%] rounded-full border border-accent/20 bg-accent/10 blur-3xl" />
            <div className="grid gap-4 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="premium-card animate-float-subtle relative overflow-hidden rounded-[2.5rem] p-3">
                <img
                  src="/images/florea-hero-product.png"
                  alt="Floréa Produktinszenierung"
                  className="h-full w-full rounded-[2rem] object-cover"
                />
                <div className="absolute left-7 top-7 rounded-full border border-white/55 bg-white/70 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#8a704e]">
                  Floréa Daily
                </div>
              </div>
              <div className="grid gap-4">
                <div className="premium-card overflow-hidden rounded-[2.5rem] p-3">
                  <img
                    src="/images/florea-athlete.png"
                    alt="Athletin mit Floréa"
                    className="h-full min-h-[18rem] w-full rounded-[2rem] object-cover"
                  />
                </div>
                <div className="premium-card rounded-[2.5rem] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
                    Clean routine support
                  </p>
                  <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">
                    Wärme, Vertrauen und Premium-Fokus in einer ruhigeren Markenwelt.
                  </h2>
                  <div className="mt-5 grid gap-3 text-sm text-secondary-foreground">
                    <div className="rounded-2xl bg-secondary px-4 py-3">
                      Goldene Akzente, warme Neutrals und echte Produktfotografie.
                    </div>
                    <div className="rounded-2xl bg-secondary px-4 py-3">
                      Entwickelt für Shake-Routinen, Gym-Alltag und bewusste Wiederholung.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pb-10">
          <button
            onClick={scrollToInfo}
            className="flex items-center gap-2 rounded-full border border-border bg-white/70 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Zur nächsten Sektion"
          >
            Scroll
            <ChevronDown className="size-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

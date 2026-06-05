'use client'

const facts = [
  ['60', 'Kapseln pro Packung'],
  ['1', 'Kapsel pro Tag'],
  ['3990', 'Euro UVP als klare Einzelpackung'],
]

export function ProductShowcase() {
  return (
    <section id="produkt" className="section-space overflow-hidden">
      <div className="site-shell">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="order-2 space-y-8 lg:order-1">
            <span className="eyebrow">Produkt Showcase</span>
            <div className="space-y-5">
              <h2 className="section-heading">
                Eine Editorial-Präsentation, die Produkt und Lifestyle sichtbar zusammenführt.
              </h2>
              <p className="section-copy">
                Floréa wird nicht wie ein klassisches Hardcore-Supplement
                inszeniert, sondern wie ein bewusst gestaltetes Daily Essential:
                präzise, modern und hochwertig.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {facts.map(([value, label]) => (
                <div key={label} className="rounded-[1.85rem] border border-border bg-white/70 p-5">
                  <p className="text-3xl font-semibold">
                    {value === '3990' ? '39,90' : value}
                    {value === '3990' ? '€' : ''}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="premium-card relative mx-auto max-w-[38rem] overflow-hidden rounded-[2.75rem] p-6 sm:p-8">
              <div className="absolute inset-x-10 top-10 h-32 rounded-full bg-accent/10 blur-3xl" />
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div className="overflow-hidden rounded-[2rem]">
                  <img
                    src="/images/florea-bottle-gym.png"
                    alt="Floréa Oreganoöl-Kapseln Produktansicht"
                    className="mx-auto h-auto w-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="rounded-[1.5rem] bg-secondary p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Design System
                    </p>
                    <p className="mt-2 text-base leading-7 text-secondary-foreground">
                      Warmes Elfenbein, dunkles Espresso und goldene Highlights.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] border border-border bg-white/75 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Premium Routine
                    </p>
                    <p className="mt-2 text-base leading-7 text-secondary-foreground">
                      Für Proteinshake-Trinker, die ihre Ernährung ernst nehmen.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <img
                  src="/images/florea-open-bottle.png"
                  alt="Floréa Kapseln im Glas"
                  className="h-full w-full rounded-[1.75rem] object-cover"
                />
                <img
                  src="/images/florea-capsules-hand.png"
                  alt="Floréa Kapseln in der Hand"
                  className="h-full w-full rounded-[1.75rem] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

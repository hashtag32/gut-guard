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
                Eine Produktpräsentation mit der Ruhe eines Premium-Tech-Launches.
              </h2>
              <p className="section-copy">
                GutGuard wird nicht wie ein klassisches Hardcore-Supplement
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
            <div className="premium-card relative mx-auto max-w-[34rem] overflow-hidden rounded-[2.75rem] p-6 sm:p-8">
              <div className="absolute inset-x-10 top-10 h-32 rounded-full bg-accent/10 blur-3xl" />
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                <div className="rounded-[2rem] bg-[#f3f4ed] p-6 sm:p-8">
                  <img
                    src="/images/gutguard-product.png"
                    alt="GutGuard Oreganoöl-Kapseln Produktansicht"
                    className="mx-auto h-auto w-full max-w-[18rem] object-contain"
                  />
                </div>
                <div className="space-y-4">
                  <div className="rounded-[1.5rem] bg-secondary p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                      Design System
                    </p>
                    <p className="mt-2 text-base leading-7 text-secondary-foreground">
                      Off-White Flächen, schwarzer Fokus, grüne Akzente.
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

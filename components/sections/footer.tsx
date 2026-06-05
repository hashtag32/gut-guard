import { BrandLogo } from '@/components/brand-logo'

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-[#efefe8] py-10">
      <div className="site-shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="space-y-4">
            <BrandLogo className="h-9 w-auto" />
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">
              Premium Oreganoöl-Kapseln für Menschen, die moderne Fitness,
              wissenschaftliche Klarheit und reduzierte Markenwelten schätzen.
            </p>
          </div>

          <div className="grid gap-3 text-sm text-muted-foreground sm:grid-cols-4 sm:gap-6 lg:text-right">
            <a href="#" className="transition-colors hover:text-foreground">
              Impressum
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Datenschutz
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Versand
            </a>
            <a href="#" className="transition-colors hover:text-foreground">
              Kontakt
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-border/80 pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} GutGuard. Protein rein. Wohlfühlen bleibt.
        </div>
      </div>
    </footer>
  )
}

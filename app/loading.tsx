export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="site-shell flex min-h-screen items-center justify-center">
        <div className="premium-card flex min-w-[18rem] flex-col items-center gap-5 px-10 py-12 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-2 border-border border-t-accent" />
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              GutGuard
            </p>
            <p className="text-lg text-foreground">Premium Experience wird geladen</p>
          </div>
        </div>
      </div>
    </div>
  )
}

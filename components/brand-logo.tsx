interface BrandLogoProps {
  dark?: boolean
  className?: string
}

export function BrandLogo({ dark = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full border ${
          dark ? 'border-white/20 text-[#e2c27d]' : 'border-[#d6be9a] text-accent'
        } bg-white/40`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.7">
          <path d="M12 20c4.5-2.6 6.7-6.1 6.7-10.8C15.6 9.2 13.5 7 12 4.2 10.5 7 8.4 9.2 5.3 9.2 5.3 13.9 7.5 17.4 12 20Z" />
          <path d="M12 5v14" />
        </svg>
      </span>
      <span className={`text-2xl tracking-[-0.06em] ${dark ? 'text-white' : 'text-foreground'}`}>
        Floréa
      </span>
    </span>
  )
}

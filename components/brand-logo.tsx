interface BrandLogoProps {
  dark?: boolean
  className?: string
}

export function BrandLogo({ dark = false, className = '' }: BrandLogoProps) {
  return (
    <img
      src={dark ? '/brand/logo-dark.svg' : '/brand/logo.svg'}
      alt="GutGuard"
      className={className}
    />
  )
}

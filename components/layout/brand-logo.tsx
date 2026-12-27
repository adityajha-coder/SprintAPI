import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="9 9 46 46"
      className={cn('size-8 shrink-0', className)}
      aria-label="SprintAPI logo"
    >
      <path d="M25 11H53L47 23H33L28 33H14Z" className="fill-foreground" />
      <path d="M39 53H11L17 41H31L36 31H50Z" fill="#0b66ff" />
    </svg>
  )
}


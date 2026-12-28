import React from 'react'

type Props = { children: React.ReactNode; className?: string }

/** Franja de papel cortado a mano, como los títulos de la guía impresa. */
export function Band({ children, className = 'bg-[var(--sierra-ink)] text-white' }: Props) {
  return (
    <span
      className={`inline-block -rotate-2 whitespace-nowrap px-4 pb-[0.22em] pt-[0.14em] [clip-path:polygon(0_7%,30%_0,62%_5%,100%_1%,98.5%_94%,70%_100%,35%_95%,1%_100%)] sm:px-6 ${className}`}
    >
      {children}
    </span>
  )
}

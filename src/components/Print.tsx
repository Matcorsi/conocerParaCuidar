import React from 'react'

type Props = {
  src: string
  alt: string
  /** Texto de la etiqueta que pisa el borde de la foto. */
  label?: string
  children?: React.ReactNode
  tilt?: 'left' | 'right'
  ratio?: string
  className?: string
}

/** Foto impresa, apenas torcida, con su etiqueta pegada encima. */
export function Print({
  src,
  alt,
  label,
  children,
  tilt = 'left',
  ratio = 'aspect-[4/3]',
  className = '',
}: Props) {
  const left = tilt === 'left'
  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        className={`w-full border-8 border-white object-cover shadow-[0_14px_30px_rgba(29,38,32,0.28)] sm:border-[12px] ${ratio} ${left ? '-rotate-2' : 'rotate-2'}`}
      />
      {(label || children) && (
        <figcaption className="relative">
          {label && (
            <span
              className={`-mt-7 inline-block bg-[var(--sierra-ink)] px-5 py-2 font-[family-name:var(--sierra-display)] font-normal text-xl text-white md:text-2xl ${left ? 'ml-4 rotate-1' : 'ml-8 -rotate-1'}`}
            >
              {label}
            </span>
          )}
          {children && <span className="mt-4 block text-lg leading-relaxed">{children}</span>}
        </figcaption>
      )}
    </figure>
  )
}

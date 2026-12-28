import React, { useEffect, useRef, useState } from 'react'
import { Phone } from 'lucide-react'

type Props = { stops: { id: string; label: string }[] }

/** Índice de la guía: sendero lateral en escritorio, barra fija en el celular. */
export function TrailNav({ stops }: Props) {
  const [active, setActive] = useState(stops[0]?.id)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' }
    )
    stops.forEach((stop) => {
      const section = document.getElementById(stop.id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [stops])

  // En el celular, la parada actual queda siempre a la vista dentro de la barra.
  useEffect(() => {
    const list = listRef.current
    const item = list?.querySelector<HTMLElement>('[aria-current="true"]')
    if (list && item) list.scrollLeft = item.offsetLeft - 24
  }, [active])

  const goTo = (event: React.MouseEvent, id: string) => {
    event.preventDefault()
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
  }

  return (
    <div className="sticky top-0 z-30 bg-[var(--sierra-deep)] text-white lg:static">
      <div className="flex items-center lg:sticky lg:top-0 lg:h-screen lg:max-h-[56rem] lg:flex-col lg:items-stretch lg:justify-between lg:py-12 lg:pl-10 lg:pr-6">
        <nav aria-label="Paradas de la guía" className="min-w-0 flex-1 lg:flex-none">
          <ul
            ref={listRef}
            className="relative flex overflow-x-auto px-3 [scrollbar-width:none] lg:block lg:overflow-visible lg:px-0 lg:before:absolute lg:before:bottom-6 lg:before:left-[7px] lg:before:top-6 lg:before:border-l-2 lg:before:border-dashed lg:before:border-white/40 lg:before:content-['']"
          >
            {stops.map((stop) => {
              const current = stop.id === active
              return (
                <li key={stop.id} className="shrink-0">
                  <a
                    href={`#${stop.id}`}
                    aria-current={current ? 'true' : undefined}
                    onClick={(event) => goTo(event, stop.id)}
                    className={`relative flex min-h-14 items-center gap-4 whitespace-nowrap px-3 text-base transition-colors duration-150 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white lg:min-h-14 lg:px-0 lg:font-[family-name:var(--sierra-display)] lg:text-xl ${
                      current
                        ? 'text-[var(--sierra-yellow)] underline decoration-[var(--sierra-yellow)] decoration-[3px] underline-offset-8 lg:no-underline'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden h-4 w-4 shrink-0 rounded-full border-2 transition-colors duration-150 ease-out lg:block ${
                        current
                          ? 'border-[var(--sierra-yellow)] bg-[var(--sierra-yellow)]'
                          : 'border-white/60 bg-[var(--sierra-deep)]'
                      }`}
                    />
                    {stop.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <a
          href="tel:107"
          aria-label="Llamar a emergencias, 107"
          className="mx-3 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[var(--color-sunset)] px-4 text-base font-bold text-[var(--sierra-ink)] transition-colors duration-150 ease-out hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:mx-0"
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          <span className="hidden sm:inline">Emergencia</span> 107
        </a>
      </div>
    </div>
  )
}

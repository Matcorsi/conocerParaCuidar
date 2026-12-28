import { fotos } from './fotos'

/** Foto de la yarará con sus tres rasgos marcados y su referencia. */
export function YararaPhoto() {
  return (
    <figure className="mt-10 grid gap-6 xl:grid-cols-[minmax(0,1fr)_15rem] xl:items-center xl:gap-10">
      <div className="relative -rotate-1 border-8 border-white shadow-[0_14px_30px_rgba(29,38,32,0.28)] sm:border-[12px]">
        <img
          src={fotos.yarara}
          alt="Yarará enroscada sobre suelo arenoso"
          className="block h-auto w-full"
        />
        {rasgos.map((rasgo, index) => (
          <span
            key={rasgo.titulo}
            aria-hidden="true"
            style={{ left: rasgo.x, top: rasgo.y }}
            className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--sierra-ink)] text-base font-bold text-white"
          >
            {index + 1}
          </span>
        ))}
      </div>
      <figcaption>
        <h3 className="font-[family-name:var(--sierra-display)] font-normal text-3xl">Cómo reconocerla</h3>
        <ol className="mt-5 grid gap-5 sm:grid-cols-3 xl:grid-cols-1">
          {rasgos.map((rasgo, index) => (
            <li key={rasgo.titulo} className="flex gap-3">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--sierra-ink)] text-base font-bold text-white"
              >
                {index + 1}
              </span>
              <span className="text-lg leading-snug">
                <strong className="block">{rasgo.titulo}</strong>
                {rasgo.detalle}
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  )
}

/** Posiciones tomadas de las líneas de referencia del PDF. */
const rasgos = [
  { titulo: 'Cabeza', detalle: 'Triangular', x: '64.1%', y: '48.6%' },
  { titulo: 'Vientre', detalle: 'Blanquecino manchado', x: '79.3%', y: '63.2%' },
  { titulo: 'Dorso', detalle: 'Castaño, con manchas oscuras arriñonadas', x: '37.1%', y: '60.8%' },
]

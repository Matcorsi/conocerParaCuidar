import {
  Cigarette,
  Facebook,
  Flame,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Scissors,
  Trash2,
} from 'lucide-react'

import { Band } from '../components/Band'
import { Contours } from '../components/Contours'
import { Print } from '../components/Print'
import { RidgeDivider } from '../components/RidgeDivider'
import { TrailNav } from '../components/TrailNav'
import { YararaPhoto } from '../components/YararaPhoto'
import { fotos } from '../components/fotos'


export default function SierrasDeTandil() {
  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] font-[family-name:var(--sierra-body)] text-[var(--sierra-ink)] [--sierra-body:'Figtree',system-ui,sans-serif] [--sierra-deep:#23443c] [--sierra-display:'Bree_Serif',Georgia,serif] [--sierra-ink:#1d2620] [--sierra-leaf:#2c5218] [--sierra-lichen:#cbd4a8] [--sierra-olive:#3b4037] [--sierra-sky:#86b5aa] [--sierra-slope:#527a70] [--sierra-yellow:#efdd0a]">
      {/* Portada */}
      <header className="relative isolate flex min-h-[85svh] w-full overflow-hidden bg-[var(--sierra-deep)] lg:min-h-screen">

        {/* Fotografía principal */}
        <img
          src={fotos.sierras}
          alt="Paisaje natural de las Sierras de Tandil"
          fetchPriority="high"
          className="absolute inset-0 -z-30 h-full w-full object-cover object-center"
        />

        {/* Oscurecimiento general */}
        <div className="absolute inset-0 -z-20 bg-black/20" />

        {/* Gradiente inferior */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Contenido principal */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-6 pb-36 pt-8 sm:px-10 sm:pb-40 sm:pt-10 lg:px-20 lg:pb-44">

          {/* ENCABEZADO / IDENTIDAD */}
          <div className="flex items-center">

            <div className="flex items-center gap-3 sm:gap-4">

              {/* Logo */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/40 bg-white p-1 shadow-lg sm:h-16 sm:w-16">
                <img
                  src="/images/icon.png"
                  alt="Logo de Conocer para Cuidar"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Nombre del proyecto */}
              <div className="flex flex-col gap-0.5">
                <span className="font-sans text-base font-semibold tracking-wide text-white sm:text-xl">
                  Conocer para Cuidar
                </span>

                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/70 sm:text-[10px]">
                  Naturaleza · Educación · Conservación
                </span>
              </div>

            </div>

          </div>

          {/* PRESENTACIÓN */}
          <div className="my-auto flex w-full max-w-3xl flex-col items-start pt-16 sm:pt-20 lg:pt-24">

            {/* Etiqueta editorial */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B6D1B9]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D5E4D6] sm:text-xs">
                Guía de naturaleza · Tandil
              </span>
            </div>

            {/* Título principal */}
            <h1 className="max-w-3xl font-[family-name:var(--sierra-display)]
              leading-[0.95] tracking-tight text-white drop-shadow-xl">

              <span className="block text-5xl font-medium
                sm:text-6xl md:text-7xl">
                Descubrí las
              </span>

              <span className="mt-2 block text-6xl font-bold
                text-[#D0DFCC] sm:text-7xl md:text-8xl lg:text-[104px]">
                SIERRAS DE TANDIL
              </span>

            </h1>

            {/* Separador */}
            <div className="my-7 h-[2px] w-14 bg-[#B6D1B9] sm:my-9 sm:w-20" />

            {/* Descripción */}
            <p className="max-w-xl text-base font-semibold leading-relaxed text-white/90 drop-shadow-md sm:text-lg md:text-xl">
              Conocé sus paisajes, descubrí su biodiversidad
              y aprendé por qué es importante proteger este
              entorno natural.
            </p>

          </div>

          {/* Indicador de desplazamiento */}
          <a
            href="#origen"
            aria-label="Descubrir las sierras"
            className="mt-12 flex flex-col items-center gap-2 self-center text-sm font-semibold tracking-widest text-white/90 transition-transform hover:translate-y-2"
          >
            DESCUBRÍ MÁS
            <span className="text-3xl">↓</span>
          </a>

        </div>

        {/* Silueta de las sierras */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-10 h-20 w-full sm:h-28 lg:h-36"
        >
          <path
            fill="var(--sierra-slope)"
            d="M0 92 L90 70 L150 84 L260 38 L330 58 L390 50 L520 112 L640 98 L760 136 L900 108 L1010 122 L1130 76 L1210 92 L1300 60 L1440 104 V200 H0Z"
          />
          <path
            fill="#3a6056"
            d="M0 128 L80 112 L190 134 L300 92 L380 104 L470 86 L610 140 L700 126 L830 158 L980 130 L1080 142 L1220 102 L1330 118 L1440 94 V200 H0Z"
          />
          <path
            fill="var(--sierra-deep)"
            d="M0 168 L120 146 L210 158 L340 122 L430 140 L560 170 L720 154 L860 178 L1040 150 L1140 162 L1290 128 L1440 160 V200 H0Z"
          />
        </svg>

      </header>


      <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <TrailNav stops={paradas} />

        <main className="min-w-0">
          {/* Origen */}
          <section
            id="origen"
            className="relative scroll-mt-14 overflow-hidden bg-[var(--sierra-deep)] px-6 py-16 text-white sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-20"
          >
            <Contours className="-right-40 -top-32 h-[56rem] w-[56rem] text-white/10" />
            <div className="relative grid gap-14 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-center">
              <div>
                <h2 className="max-w-[16ch] font-[family-name:var(--sierra-display)] font-normal text-4xl leading-tight md:text-5xl">
                  Las sierras más antiguas de la Argentina
                </h2>
                <p className="mt-10 font-[family-name:var(--sierra-display)] font-normal leading-none text-[var(--sierra-yellow)]">
                  <span className="block text-[7.5rem] leading-[0.85] sm:text-[11rem] lg:text-[13rem]">2.500</span>
                  <span className="mt-5 block text-2xl md:text-4xl">millones de años, y más</span>
                </p>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/90">
                  Nuestras sierras pertenecen al sistema de <strong>Tandilia</strong>, de origen
                  precámbrico. Esto las convierte en el sistema serrano más antiguo del país. Estas formaciones rocosas
                  existes mucho antes que la aparicion de los dinosaurios en el planeta tierra.
                </p>
                <p className="mt-4 max-w-xl text-lg font-semibold leading-relaxed">
                  Por eso necesitamos que las conozcas: así nos ayudás a cuidarlas.
                </p>
              </div>
              <Print
                src={fotos.sierra}
                alt="Ladera rocosa de las sierras de Tandil"
                tilt="right"
                className="w-full max-w-md"
              />
            </div>
          </section>
          <RidgeDivider from="var(--sierra-deep)" to="#FAFAF9" flip />

          {/* Paisaje */}
          <section id="paisaje" className="scroll-mt-16 px-6 pt-8 sm:px-10 lg:scroll-mt-0 lg:px-16">
            <div className="grid gap-8 pt-6 md:grid-cols-2 md:items-center md:gap-12">
              <div>
                <h2 className="font-[family-name:var(--sierra-display)] font-normal text-5xl leading-[1.05] text-[var(--color-depth-blue)] md:text-6xl xl:text-7xl">
                  ACÁ NO HABÍA <Band className="mt-1 bg-[var(--sierra-leaf)] text-white">ÁRBOLES</Band>
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-gray-700">
                  Nuestra región originalmente no contaba con árboles. Cualquier árbol que veas en
                  el camino fue introducido.
                </p>
              </div>
              <Print
                src={fotos.pinos}
                alt="Plantación de pinos con sierras al fondo"
                label="Pinos: especie exótica"
                tilt="right"
                ratio="aspect-[3/2]"
              />
            </div>

            <h3 className="mt-24 font-[family-name:var(--sierra-display)] font-normal text-3xl text-[var(--color-depth-blue)] md:text-5xl">
              LO QUE SÍ HABÍA, <Band className="mt-1 bg-[var(--sierra-leaf)] text-white"> DE LA ROCA AL LLANO</Band>
            </h3>
            <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
              <Print
                src={fotos.roquedal}
                alt="Roquedal con matas de vegetación entre las piedras"
                label="En los roquedales"
              >
                Matorrales, líquenes, musgos y hepáticas.
              </Print>
              <Print
                src={fotos.pastizal}
                alt="Pastizal pampeano bajo un cielo con nubes"
                label="En la llanura"
                tilt="right"
                className="md:mt-24"
              >
                Gramíneas características del pastizal pampeano.
              </Print>
            </div>
          </section>
          <RidgeDivider from="#FAFAF9" to="var(--sierra-lichen)" variant="descent" />

          {/* Plantas */}
          <section id="plantas" className="scroll-mt-16 bg-[var(--sierra-lichen)] lg:scroll-mt-0">
            <div className="px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
              <h2 className="font-[family-name:var(--sierra-display)] font-normal text-5xl leading-[1.05] md:text-7xl">
                PLANTAS <Band>NATIVAS</Band>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed">
                Algunas de las especies de nuestra región. Conservarlas es fundamental para mantener
                el equilibrio del ecosistema.
              </p>
              <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-3 pl-1 sm:gap-x-4 sm:gap-y-4">
                {plantas.map((planta) => (
                  <li
                    key={planta.nombre}
                    className={`-skew-x-12 px-4 py-2 sm:px-6 sm:py-3 ${planta.nota ? 'bg-[var(--sierra-ink)] text-[var(--sierra-yellow)]' : 'bg-[var(--sierra-leaf)] text-white'}`}
                  >
                    <span className="block skew-x-12">
                      <span className="font-[family-name:var(--sierra-display)] font-normal text-xl md:text-2xl">
                        {planta.cientifico ? <em>{planta.nombre}</em> : planta.nombre}
                      </span>
                      {planta.nota && (
                        <span className="block text-base text-white">{planta.nota}</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-16 font-[family-name:var(--sierra-display)] font-normal text-3xl md:text-4xl">Qué las amenaza</h3>
              <ul className="mt-5 grid max-w-3xl list-disc gap-x-12 gap-y-2 pl-5 text-lg leading-relaxed sm:grid-cols-2">
                <li>Reducción y modificación del hábitat</li>
                <li>Extracción para cultivo</li>
                <li>Especies exóticas: pinos, retamas, aromos</li>
                <li>Cambios climáticos</li>
                <li>Extracción para uso comercial</li>
              </ul>
            </div>

            <RidgeDivider from="var(--sierra-lichen)" to="var(--color-sunset)" />
            <div className="bg-[var(--color-sunset)] px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
              <h3 className="font-[family-name:var(--sierra-display)] font-normal text-4xl md:text-5xl">
                SI LAS QUERÉS <Band>PROTEGER</Band>
              </h3>
              <ul className="mt-8">
                {cuidados.map(({ icon: Icon, texto }) => (
                  <li
                    key={texto}
                    className="flex items-center gap-5 border-t-2 border-[#1d2620]/25 py-5 font-[family-name:var(--sierra-display)] font-normal text-[1.75rem] leading-tight sm:text-5xl lg:text-6xl"
                  >
                    <Icon aria-hidden="true" className="h-9 w-9 shrink-0 sm:h-12 sm:w-12" />
                    {texto}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <RidgeDivider from="var(--color-sunset)" to="var(--sierra-olive)" flip />

          {/* Animales */}
          <section
            id="animales"
            className="relative scroll-mt-14 overflow-hidden bg-[var(--sierra-olive)] px-6 py-14 text-white sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-20"
          >
            <Contours className="-right-64 top-10 h-[64rem] w-[64rem] text-white/10" />
            <h2 className="relative font-[family-name:var(--sierra-display)] font-normal text-5xl leading-[1.05] md:text-7xl">
              FAUNA <Band className="bg-[var(--sierra-lichen)] text-[var(--sierra-ink)]">NATIVA</Band>
            </h2>
            <p className="relative mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Con un poco de suerte y silencio, tal vez nos encontremos con ellos.
            </p>
            <dl className="relative mt-12">
              {fauna.map((grupo) => (
                <div
                  key={grupo.clase}
                  className="grid gap-4 border-t border-white/25 py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8"
                >
                  <dt className="font-[family-name:var(--sierra-display)] font-normal text-xl md:pt-1">
                    <Band className="bg-[var(--color-sunset)] text-[var(--sierra-ink)]">{grupo.clase}</Band>
                  </dt>
                  <dd>
                    <ul className="flex flex-wrap gap-x-8 gap-y-3 font-[family-name:var(--sierra-display)] font-normal text-2xl md:text-[2rem] md:leading-tight">
                      {grupo.especies.map((especie) => (
                        <li key={especie}>{especie}</li>
                      ))}
                    </ul>
                    {grupo.nota && <p className="mt-3 text-base text-white/85">{grupo.nota}</p>}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="relative mt-14 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] xl:gap-14">
              <div>
                <h3 className="font-[family-name:var(--sierra-display)] font-normal text-3xl leading-tight md:text-4xl">
                  Evitemos accidentes con nuestra fauna
                </h3>
                <ul className="mt-6 list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-[var(--color-sunset)]">
                  <li>Mirá siempre dónde pisás.</li>
                  <li>Intentá no desviarte de los senderos.</li>
                  <li>No dejes restos de alimentos.</li>
                  <li>Usá zapatos adecuados.</li>
                </ul>
              </div>
              <div className="divide-y divide-[#1d2620]/30 self-start rounded-lg bg-[var(--color-sunset)] px-6 text-[var(--sierra-ink)] sm:px-8">
                <p className="py-6 text-lg leading-relaxed">
                  <strong className="block font-[family-name:var(--sierra-display)] font-normal text-2xl">En caminos rurales, despacio</strong>
                  Circulemos lento para evitar atropellamientos.
                </p>
                <p className="py-6 text-lg leading-relaxed">
                  <strong className="block font-[family-name:var(--sierra-display)] font-normal text-2xl">Ante una mordedura, al médico</strong>
                  Asistí a un centro médico, por más que la herida sea leve.
                </p>
              </div>
            </div>
          </section>
          <RidgeDivider from="var(--sierra-olive)" to="var(--sierra-yellow)" flip />

          {/* Yarará */}
          <section
            id="yarara"
            className="scroll-mt-16 bg-[var(--sierra-yellow)] px-6 py-14 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-20"
          >
            <h2 className="font-[family-name:var(--sierra-display)] font-normal text-7xl leading-none md:text-[10rem]">
              <Band className="bg-[var(--sierra-ink)] text-[var(--sierra-yellow)]">Yarará</Band>
            </h2>
            <p className="mt-8 max-w-2xl text-xl font-medium leading-relaxed">
              No es una serpiente agresiva: ataca solo si se siente amenazada. Controla la población
              de roedores, como ratas y ratones. Es una controladora de plagas natural.
            </p>
            <YararaPhoto />

            <div className="mt-16 grid gap-12 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:gap-14">
              <div className="rounded-lg bg-[var(--sierra-ink)] p-6 text-white sm:p-10">
                <h3 className="font-[family-name:var(--sierra-display)] font-normal text-3xl md:text-4xl">Si hay una mordedura</h3>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="font-[family-name:var(--sierra-display)] font-normal text-6xl text-[var(--sierra-yellow)] md:text-8xl">
                    12 horas
                  </span>
                  <span className="text-lg">es el margen para aplicar el suero antiofídico.</span>
                </p>
                <h4 className="mt-9 text-lg font-bold text-[var(--sierra-yellow)]">Qué hacer</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                  <li>Mantener a la persona tranquila.</li>
                  <li>Darle agua y taparla si tiene frío.</li>
                  <li>Trasladarla para su atención médica.</li>
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="tel:107"
                    className="inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-lg bg-[var(--sierra-yellow)] px-6 py-3 text-lg font-bold text-[var(--sierra-ink)] transition-colors duration-150 ease-out hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone aria-hidden="true" className="h-5 w-5" />
                    Ambulancia 107
                  </a>
                  <a
                    href="tel:100"
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-lg border border-white/50 px-6 py-3 text-lg font-bold transition-colors duration-150 ease-out hover:bg-white hover:text-[var(--sierra-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Bomberos 100
                  </a>
                </div>
              </div>

              <div className="space-y-10">
                <div>
                  <h3 className="font-[family-name:var(--sierra-display)] font-normal text-3xl">Qué no hacer</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                    <li>No realizar torniquetes.</li>
                    <li>No beber bebidas alcohólicas.</li>
                    <li>No colocar remedios caseros.</li>
                    <li>No realizar cortes ni incisiones.</li>
                    <li>No succionar para extraer el veneno.</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-[family-name:var(--sierra-display)] font-normal text-3xl">Cómo prevenir accidentes</h3>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                    <li>Mantener limpios los patios y jardines.</li>
                    <li>No meter las manos donde no se ve qué hay dentro o detrás.</li>
                    <li>Usar botas en zonas donde pueda haber serpientes venenosas.</li>
                    <li>No manipular animales sin conocimiento previo.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
          <RidgeDivider from="var(--sierra-yellow)" to="#FAFAF9" />

          {/* Equilibrio */}
          <section
            id="equilibrio"
            className="scroll-mt-16 px-6 py-14 sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-20"
          >
            <h2 className="font-[family-name:var(--sierra-display)] font-normal text-4xl text-[var(--color-depth-blue)] md:text-6xl">
              Si no queremos esto…
            </h2>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-[family-name:var(--sierra-display)] font-normal text-3xl text-gray-600 md:text-4xl">
              {plagas.map((plaga) => (
                <li key={plaga} className="line-through decoration-[var(--color-sunset)] decoration-[3px]">
                  {plaga}
                </li>
              ))}
            </ul>

            <h2 className="mt-16 font-[family-name:var(--sierra-display)] font-normal text-4xl text-[var(--color-depth-blue)] md:text-6xl">
              …no matemos esto
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {aliados.map((aliado, index) => (
                <Print
                  key={aliado.nombre}
                  src={aliado.foto}
                  alt={aliado.alt}
                  label={aliado.nombre}
                  tilt={index % 2 ? 'right' : 'left'}
                  ratio="aspect-[5/4]"
                />
              ))}
            </div>
            <p className="mt-12 max-w-2xl text-lg leading-relaxed text-gray-700">
              Todos los organismos contribuyen directa o indirectamente al funcionamiento de los
              ecosistemas y dan una gran variedad de servicios que mejoran la calidad de vida del ser
              humano.
            </p>
            <p className="mt-4 max-w-2xl font-[family-name:var(--sierra-display)] font-normal text-2xl leading-snug md:text-3xl">
              CUIDEMOS Y ENTENDAMOS A LA FAUNA QUE NOS RODEA
            </p>
          </section>
          <RidgeDivider from="#FAFAF9" to="var(--color-depth-blue)" flip />

          {/* Visita */}
          <section
            id="visita"
            className="relative scroll-mt-14 overflow-hidden bg-[var(--color-depth-blue)] px-6 py-14 text-white sm:px-10 lg:scroll-mt-0 lg:px-16 lg:py-20"
          >
            <Contours className="-left-72 -top-48 h-[60rem] w-[60rem] text-white/10" />
            <div className="relative flex flex-col gap-10 md:flex-row md:items-center md:gap-14">
              <img
                src={fotos.granja}
                alt="Granja Los Pibes, centro de rescate de fauna silvestre"
                className="h-40 w-40 shrink-0 rounded-full bg-white object-contain p-7 lg:h-60 lg:w-60 lg:p-9"
              />
              <div className="min-w-0">
                <h2 className="font-[family-name:var(--sierra-display)] font-normal text-4xl leading-tight md:text-5xl">
                  CONOCER PARA CUIDAR Y CONSERVAR.
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
                  Esta guía es una iniciativa de Granja Los Pibes. Para conocer más sobre nuestra
                  flora y fauna, visitá nuestro lugar.
                </p>
                <ul className="mt-7 grid gap-x-8 gap-y-1 text-lg sm:grid-cols-2">
                  <li className="flex min-h-11 items-center gap-3">
                    <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--color-sunset)]" />
                    Pje. El Centinela, Tandil
                  </li>
                  {contactos.map(({ icon: Icon, texto, href, etiqueta }) => (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={etiqueta}
                        className="inline-flex min-h-11 items-center gap-3 underline decoration-white/40 underline-offset-4 transition-colors duration-150 ease-out hover:decoration-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--color-sunset)]" />
                        {texto}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="border-t border-white/15 bg-[var(--color-depth-blue)] px-6 py-8 text-center text-base text-white/80">
        &copy; {new Date().getFullYear()} Sierras de Tandil. Todos los derechos reservados.
        Desarrollado por{' '}
        <a
          href="https://matco-software.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#F5F1E6] underline underline-offset-4"
        >
          Matco
        </a>
        .
      </footer>
    </div>
  )
}

export const argTypes = {
  titulo: { control: 'text' },
  destacado: { control: 'text' },
  bajada: { control: 'text' },
}

const paradas = [
  { id: 'origen', label: 'Origen' },
  { id: 'paisaje', label: 'Paisaje' },
  { id: 'plantas', label: 'Plantas' },
  { id: 'animales', label: 'Animales' },
  { id: 'yarara', label: 'Yarará' },
  { id: 'equilibrio', label: 'Equilibrio' },
  { id: 'visita', label: 'Visitanos' },
]

const plantas: { nombre: string; cientifico?: boolean; nota?: string }[] = [
  { nombre: 'Polyblastia sp.', cientifico: true },
  { nombre: 'Calaguala' },
  { nombre: 'Estrellita' },
  { nombre: 'Azucena' },
  { nombre: 'Cortadera' },
  { nombre: 'Paja colorada' },
  { nombre: 'Chilca' },
  { nombre: 'Carqueja' },
  { nombre: 'Vinagrillo' },
  { nombre: 'Macachín' },
  { nombre: 'Malva' },
  { nombre: 'Tuna' },
  { nombre: 'Tunilla' },
  { nombre: 'Curro' },
  { nombre: 'Mastuerzo tandilense' },
  {
    nombre: 'Baccharis tandilensis',
    cientifico: true,
    nota: 'Arbusto endémico de nuestra región',
  },
]

const cuidados = [
  { icon: Flame, texto: 'No enciendas fogatas' },
  { icon: Cigarette, texto: 'No arrojes cigarrillos' },
  { icon: Trash2, texto: 'No arrojes basura' },
  { icon: Scissors, texto: 'No las cortes' },
]

const fauna: { clase: string; especies: string[]; nota?: string }[] = [
  {
    clase: 'Mamíferos',
    especies: [
      'Puma',
      'Gato montés',
      'Zorro',
      'Hurón menor',
      'Mulita',
      'Coipo',
      'Carpincho',
      'Zarigüeya',
      'Vizcacha',
      'Murciélago',
    ],
  },
  { clase: 'Aves', especies: ['Rapaces', 'Paseriformes (pájaros)', 'De laguna', 'Corredoras'] },
  { clase: 'Reptiles', especies: ['Serpientes', 'Lagartos', 'Lagartijas'] },
  {
    clase: 'Anfibios',
    especies: ['Sapos', 'Ranas', 'Sapito de las sierras'],
    nota: 'El sapito de las sierras es endémico.',
  },
]

const plagas = ['Alacranes', 'Cucarachas', 'Mosquitos', 'Garrapatas', 'Ratas']

const aliados = [
  { nombre: 'Zarigüeyas', foto: fotos.zarigueya, alt: 'Zarigüeya sobre una rama' },
  { nombre: 'Murciélagos', foto: fotos.murcielago, alt: 'Murciélago visto de cerca' },
  { nombre: 'Serpientes', foto: fotos.serpiente, alt: 'Serpiente sobre suelo de grava' },
]

const contactos = [
  {
    icon: MessageCircle,
    texto: '0249 454-5992',
    href: 'https://wa.me/5492494545992',
    etiqueta: 'WhatsApp 0249 454-5992',
  },
  {
    icon: Instagram,
    texto: 'granja_los_pibes',
    href: 'https://www.instagram.com/granja_los_pibes',
    etiqueta: 'Instagram granja_los_pibes',
  },
  {
    icon: Facebook,
    texto: 'granjalospibes',
    href: 'https://www.facebook.com/granjalospibes',
    etiqueta: 'Facebook granjalospibes',
  },
]

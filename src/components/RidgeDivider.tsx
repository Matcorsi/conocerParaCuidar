type Props = {
  /** Color de la sección de arriba. */
  from: string
  /** Color de la sección de abajo. */
  to: string
  /** "ridge" es una cresta; "descent" baja de la roca al llano. */
  variant?: 'ridge' | 'descent'
  flip?: boolean
}

/** El equivalente serrano de WaveSection: separa secciones con un perfil de sierra. */
export function RidgeDivider({ from, to, variant = 'ridge', flip = false }: Props) {
  const descent = variant === 'descent'
  return (
    <div aria-hidden="true" className="-mb-px overflow-hidden" style={{ backgroundColor: from }}>
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        className={`block w-full ${descent ? 'h-28 md:h-44' : 'h-20 md:h-32'} ${flip ? '-scale-x-100' : ''}`}
      >
        <path fill={to} opacity={0.4} d={descent ? DESCENT_BACK : RIDGE_BACK} />
        <path fill={to} d={descent ? DESCENT : RIDGE} />
      </svg>
    </div>
  )
}

const RIDGE_BACK =
  'M0 70 L90 52 L170 74 L300 22 L380 40 L500 72 L600 46 L690 60 L770 18 L850 44 L1000 30 L1110 64 L1200 40 V161 H0Z'

const DESCENT_BACK =
  'M0 18 L70 4 L150 20 L240 8 L330 34 L450 60 L560 82 L690 98 L860 118 L1200 126 V161 H0Z'

const RIDGE =
  'M0 112 L70 88 L120 98 L210 44 L262 62 L310 50 L420 104 L520 92 L610 124 L720 96 L800 106 L905 62 L960 78 L1040 58 L1130 102 L1200 90 V161 H0Z'

const DESCENT =
  'M0 46 L48 28 L82 36 L128 14 L170 34 L214 26 L262 58 L306 52 L352 82 L410 78 L468 106 L540 110 L620 128 L740 134 L900 140 L1200 142 V161 H0Z'

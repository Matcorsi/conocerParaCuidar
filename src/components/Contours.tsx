/** Curvas de nivel, como en un mapa topográfico. Van detrás del contenido. */
export function Contours({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {rings.map((d, index) => (
        <path key={index} d={d} />
      ))}
    </svg>
  )
}

const rings = Array.from({ length: 13 }, (_, ring) => {
  const points = Array.from({ length: 90 }, (_, step) => {
    const angle = (step / 90) * Math.PI * 2
    const wobble =
      1 +
      0.17 * Math.sin(2 * angle + 0.6 + ring * 0.06) +
      0.09 * Math.sin(3 * angle + 1.3 - ring * 0.09) +
      0.03 * Math.sin(5 * angle + ring * 0.2)
    const radius = (28 + ring * 30) * wobble
    return `${(500 + radius * Math.cos(angle)).toFixed(1)} ${(500 + radius * Math.sin(angle)).toFixed(1)}`
  })
  return `M${points.join(' L')}Z`
})

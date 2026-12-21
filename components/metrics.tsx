import { ClipboardCheck, Compass, Handshake, ShieldCheck } from "lucide-react"

const benefits = [
  { icon: ClipboardCheck, label: "Valoración gratuita y sin compromiso" },
  { icon: Compass, label: "Estrategia personalizada para tu vivienda" },
  { icon: ShieldCheck, label: "Discreción durante todo el proceso" },
  { icon: Handshake, label: "Acompañamiento hasta la firma" },
]

export function Metrics() {
  return (
    <section id="ventajas-servicio" className="border-y border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm font-medium text-foreground">
              <Icon className="size-5 shrink-0 text-primary" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

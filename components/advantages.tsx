import { ClipboardCheck, Compass, Handshake, ShieldCheck } from "lucide-react"

const advantages = [
  {
    icon: ClipboardCheck,
    title: "Valoración gratuita",
    description:
      "Solicita una primera valoración de tu piso en el Eixample, sin coste ni compromiso de venta.",
  },
  {
    icon: Compass,
    title: "Estrategia personalizada",
    description:
      "Explora un plan de venta que tenga en cuenta las características de tu vivienda y tus preferencias.",
  },
  {
    icon: ShieldCheck,
    title: "Trato discreto",
    description:
      "Comparte solo la información necesaria para recibir respuesta y acuerda cómo quieres gestionar la venta.",
  },
  {
    icon: Handshake,
    title: "Acompañamiento hasta la firma",
    description:
      "Si decides vender, podrás contar con acompañamiento en las distintas etapas hasta la firma.",
  },
]

export function Advantages() {
  return (
    <section id="ventajas" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-medium uppercase tracking-widest text-primary">
          Por qué elegirnos
        </span>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
          Las ventajas de vender con un especialista
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Vender una vivienda de alto standing requiere estrategia, red y experiencia. Esto es lo que ponemos a tu
          disposición.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {advantages.map((item) => (
          <div
            key={item.title}
            className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-serif text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

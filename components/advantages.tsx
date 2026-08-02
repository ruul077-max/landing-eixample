import { Award, Camera, Handshake, LineChart, Lock, Users } from "lucide-react"

const advantages = [
  {
    icon: LineChart,
    title: "Precio óptimo de mercado",
    description:
      "Análisis comparativo del Eixample para fijar el precio que maximiza tu beneficio sin frenar la venta.",
  },
  {
    icon: Users,
    title: "Compradores cualificados",
    description:
      "Cartera privada de compradores nacionales e internacionales con capacidad real de compra.",
  },
  {
    icon: Camera,
    title: "Marketing de lujo",
    description:
      "Reportaje fotográfico profesional, home staging y tour virtual que realzan cada detalle de tu vivienda.",
  },
  {
    icon: Lock,
    title: "Discreción total",
    description:
      "Gestionamos la venta con la máxima confidencialidad, incluso en operaciones off-market.",
  },
  {
    icon: Handshake,
    title: "Negociación experta",
    description:
      "Defendemos tus intereses en cada oferta para cerrar en las mejores condiciones posibles.",
  },
  {
    icon: Award,
    title: "Acompañamiento integral",
    description:
      "Asesoría legal, fiscal y notarial coordinada hasta la firma. Tú solo te ocupas de firmar.",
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

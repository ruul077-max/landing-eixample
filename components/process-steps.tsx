const steps = [
  {
    number: "01",
    title: "Valoración gratuita",
    description:
      "Revisamos la información que compartas para conversar contigo sobre el piso y sus características. La solicitud inicial es gratuita y no te obliga a vender.",
  },
  {
    number: "02",
    title: "Estrategia y preparación",
    description:
      "Si decides avanzar, podrás valorar con el equipo una estrategia de comercialización adaptada a tu vivienda y a tus preferencias.",
  },
  {
    number: "03",
    title: "Promoción y visitas",
    description:
      "Las acciones de promoción y las visitas se acuerdan contigo antes de iniciar la comercialización.",
  },
  {
    number: "04",
    title: "Cierre y firma",
    description:
      "Si encargas la venta, el equipo podrá acompañarte en la gestión de las ofertas y en los pasos acordados hasta la firma.",
  },
]

export function ProcessSteps() {
  return (
    <section id="proceso" className="border-y border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Cómo trabajamos
          </span>
          <h2 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            Un proceso claro en cuatro pasos
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Desde la primera valoración hasta la firma, te acompañamos en cada fase con transparencia total.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.number} className="relative rounded-xl border border-border bg-background p-6">
              <span className="font-serif text-4xl font-semibold text-primary/30">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

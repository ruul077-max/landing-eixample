const steps = [
  {
    number: "01",
    title: "Valoración gratuita",
    description:
      "Analizamos tu vivienda y el mercado del Eixample para entregarte un informe de valoración detallado y sin compromiso.",
  },
  {
    number: "02",
    title: "Estrategia y preparación",
    description:
      "Definimos el plan de venta, preparamos el material profesional y realzamos tu piso para atraer al comprador ideal.",
  },
  {
    number: "03",
    title: "Promoción y visitas",
    description:
      "Presentamos tu propiedad a compradores cualificados y coordinamos visitas selectas con total discreción.",
  },
  {
    number: "04",
    title: "Cierre y firma",
    description:
      "Negociamos la mejor oferta y te acompañamos en toda la gestión legal y notarial hasta la firma final.",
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

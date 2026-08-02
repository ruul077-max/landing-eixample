const metrics = [
  { value: "€1.2M", label: "Precio medio de venta" },
  { value: "48 días", label: "Tiempo medio de venta" },
  { value: "98%", label: "Del precio de valoración" },
  { value: "320+", label: "Propiedades vendidas" },
]

export function Metrics() {
  return (
    <section id="metricas" className="border-y border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col items-center text-center">
              <p className="font-serif text-4xl font-semibold text-primary md:text-5xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const questions = [
  {
    question: "¿Cómo se realiza la valoración del piso?",
    answer:
      "Un profesional revisará la información que compartas y se pondrá en contacto contigo para conocer mejor la vivienda. Si estás de acuerdo, se podrá coordinar una visita para preparar una valoración orientativa basada en las características del piso y su zona.",
  },
  {
    question: "¿La valoración tiene algún coste?",
    answer:
      "La solicitud de valoración inicial es gratuita y no implica contratar ningún servicio.",
  },
  {
    question: "¿Tengo que comprometerme a vender?",
    answer:
      "No. Solicitar una valoración no te obliga a poner el piso a la venta ni a firmar un encargo de intermediación.",
  },
  {
    question: "¿Cuánto dura el proceso de valoración?",
    answer:
      "Depende de la información disponible y de si hace falta coordinar una visita. Tras recibir tu solicitud, el equipo contactará contigo para explicarte los siguientes pasos y acordar los plazos.",
  },
]

export function FAQ() {
  return (
    <section id="preguntas-frecuentes" className="mx-auto max-w-4xl px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-medium uppercase tracking-widest text-primary">Resolvemos tus dudas</span>
        <h2 className="mt-3 text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
          Preguntas frecuentes sobre vender tu piso en el Eixample
        </h2>
      </div>
      <div className="mt-10 flex flex-col divide-y divide-border border-y border-border">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group py-5">
            <summary className="min-h-11 cursor-pointer list-none pr-8 font-medium marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
              {question}
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

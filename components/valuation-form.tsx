"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { CheckCircle2, Lock, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { sendValuation, type ValuationState } from "@/app/actions/send-valuation"

const inputClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"

const initialState: ValuationState = { status: "idle" }

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      className="mt-1 w-full bg-primary text-primary-foreground hover:bg-primary/90"
    >
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Enviando...
        </>
      ) : (
        "Solicitar valoración gratuita"
      )}
    </Button>
  )
}

export function ValuationForm() {
  const [state, formAction] = useActionState(sendValuation, initialState)

  return (
    <section id="valoracion" className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <div className="grid items-start gap-12 lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col gap-6">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Valoración gratuita
          </span>
          <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            Descubre cuánto vale tu piso en el Eixample
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Completa el formulario y un especialista se pondrá en contacto contigo para ofrecerte una valoración
            profesional, gratuita y sin compromiso de tu propiedad.
          </p>

          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Informe de valoración personalizado",
              "Análisis del mercado de tu zona",
              "Respuesta en menos de 24 horas",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
            Tus datos son confidenciales y no se comparten con terceros.
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xl md:p-8">
          {state.status === "success" ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-semibold">¡Solicitud recibida!</h3>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Gracias por tu confianza. Un especialista del Eixample te contactará en menos de 24 horas con tu
                valoración.
              </p>
            </div>
          ) : (
            <form action={formAction} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nombre" className="text-sm font-medium">
                    Nombre completo
                  </label>
                  <input id="nombre" name="nombre" required placeholder="Nombre y apellidos" className={inputClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="telefono" className="text-sm font-medium">
                    Teléfono
                  </label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    required
                    placeholder="600 000 000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tucorreo@email.com"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="direccion" className="text-sm font-medium">
                  Dirección de la propiedad
                </label>
                <input
                  id="direccion"
                  name="direccion"
                  required
                  placeholder="Calle y número, Eixample"
                  className={inputClass}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="tipo" className="text-sm font-medium">
                    Tipo de vivienda
                  </label>
                  <select id="tipo" name="tipo" required defaultValue="" className={inputClass}>
                    <option value="" disabled>
                      Selecciona
                    </option>
                    <option value="piso">Piso</option>
                    <option value="atico">Ático</option>
                    <option value="duplex">Dúplex</option>
                    <option value="planta-noble">Planta noble</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="metros" className="text-sm font-medium">
                    Superficie (m²)
                  </label>
                  <input
                    id="metros"
                    name="metros"
                    type="number"
                    min={0}
                    placeholder="Ej. 140"
                    className={inputClass}
                  />
                </div>
              </div>

              <SubmitButton />

              {state.status === "error" && (
                <p className="text-center text-sm text-destructive" role="alert">
                  {state.message}
                </p>
              )}

              <p className="text-center text-xs text-muted-foreground">
                Al enviar aceptas ser contactado por nuestro equipo de especialistas.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

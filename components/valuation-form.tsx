"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { CheckCircle2, Lock, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { sendValuation, type ValuationState } from "@/app/actions/send-valuation"

const inputClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"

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
            Valoración gratuita en Barcelona
          </span>
          <h2 className="text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">
            Descubre cuánto vale tu piso en el Eixample
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Déjanos tu nombre, teléfono y zona aproximada. Usaremos estos datos únicamente para responder a tu
            solicitud y explicarte los siguientes pasos, sin compromiso.
          </p>

          <ul className="flex flex-col gap-3 text-sm">
            {[
              "Valoración inicial gratuita",
              "Estrategia adaptada a tu vivienda",
              "Acompañamiento hasta la firma",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>

          <p className="flex items-center gap-2 text-sm leading-relaxed text-muted-foreground">
            <Lock className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            Usaremos tus datos para responderte. Solo se comunicarán a la inmobiliaria colaboradora si marcas tu consentimiento opcional.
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
                Gracias por tu interés. Revisaremos tu solicitud y nos pondremos en contacto contigo para explicarte los siguientes pasos.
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
                  <label htmlFor="zona" className="text-sm font-medium">
                  Zona o calle del piso
                </label>
                <input
                  id="zona"
                  name="zona"
                  required
                  maxLength={120}
                  autoComplete="address-level3"
                  placeholder="Por ejemplo, calle Aragó o Sant Antoni"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="mensaje" className="text-sm font-medium">
                  ¿Quieres contarnos algo más? <span className="text-muted-foreground">(opcional)</span>
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  maxLength={1000}
                  rows={3}
                  placeholder="Detalles útiles para responderte. No incluyas documentos ni datos bancarios."
                  className={`${inputClass} min-h-24 resize-y`}
                />
              </div>

              <fieldset className="flex flex-col gap-4 text-sm leading-relaxed">
                <legend className="sr-only">Consentimiento para el tratamiento de datos</legend>
                <label htmlFor="consentimiento" className="flex min-h-11 cursor-pointer items-start gap-3">
                  <input id="consentimiento" name="consentimiento" type="checkbox" required value="si" className="mt-1 size-4 shrink-0 accent-primary" />
                  <span>
                    He leído la <a href="/politica-privacidad" className="text-primary underline underline-offset-4">política de privacidad</a> y consiento el tratamiento de mis datos para responder a esta solicitud. <span aria-hidden="true">*</span>
                  </span>
                </label>
                <label htmlFor="cesion" className="flex min-h-11 cursor-pointer items-start gap-3 text-muted-foreground">
                  <input id="cesion" name="cesion" type="checkbox" value="si" className="mt-1 size-4 shrink-0 accent-primary" />
                  <span>
                    Consiento que mis datos se comuniquen a <strong className="font-medium text-foreground">[COMPLETAR: nombre legal de la inmobiliaria colaboradora]</strong> para que pueda contactarme y gestionar esta solicitud. Es opcional y puedo retirar este consentimiento.
                  </span>
                </label>
              </fieldset>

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

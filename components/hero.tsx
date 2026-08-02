import { MapPin, ShieldCheck, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:px-6 md:py-24 lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            Especialistas en el Eixample, Barcelona
          </span>

          <h1 className="text-balance font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Vende tu piso de lujo al mejor precio del mercado
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Acompañamos a propietarios del Eixample en la venta de viviendas exclusivas con una estrategia
            personalizada, discreción absoluta y compradores cualificados.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              render={<a href="#valoracion" />}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Solicitar valoración gratuita
            </Button>
            <Button
              render={<a href="#proceso" />}
              size="lg"
              variant="outline"
              className="border-border bg-transparent text-foreground hover:bg-secondary"
            >
              Ver cómo funciona
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Valoración sin compromiso
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 text-primary" aria-hidden="true" />
              Más de 320 propietarios asesorados
            </span>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div className="overflow-hidden rounded-xl border border-border shadow-2xl shadow-black/40">
            <img
              src="/eixample-luxury-living.png"
              alt="Interior de un piso de lujo en un edificio modernista del Eixample de Barcelona"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-border bg-card p-5 shadow-xl md:block">
            <p className="font-serif text-3xl font-semibold text-primary">+18%</p>
            <p className="mt-1 text-xs text-muted-foreground">
              sobre el precio de salida medio
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

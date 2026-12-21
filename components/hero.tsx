import { MapPin, ShieldCheck } from "lucide-react"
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
            Vender tu piso en el Eixample, con una estrategia a tu medida
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Te acompañamos para vender tu piso en el Eixample de Barcelona con una valoración gratuita,
            una estrategia personalizada y discreción en cada etapa.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              nativeButton={false}
              render={<a href="#valoracion" />}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Solicitar valoración gratuita
            </Button>
            <Button
              nativeButton={false}
              render={<a href="#proceso" />}
              size="lg"
              variant="outline"
              className="border-border bg-transparent text-foreground hover:bg-secondary"
            >
              Ver cómo funciona
            </Button>
          </div>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button nativeButton={false} render={<a href="https://wa.me/34627699054" target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp (se abre en una pestaña nueva)" />} size="lg" variant="outline" className="min-h-11 border-border bg-transparent text-foreground hover:bg-secondary">
              WhatsApp
            </Button>
            <Button nativeButton={false} render={<a href="tel:+34627699054" />} size="lg" variant="outline" className="min-h-11 border-border bg-transparent text-foreground hover:bg-secondary">
              Llamar: 627 699 054
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              Valoración gratuita y sin compromiso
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

        </div>
      </div>
    </section>
  )
}

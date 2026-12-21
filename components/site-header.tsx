import { Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight">
            Eixample<span className="text-primary">Prime</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          <a href="#ventajas" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Ventajas
          </a>
          <a href="#proceso" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Proceso
          </a>
          <a href="#preguntas-frecuentes" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Preguntas frecuentes
          </a>
        </nav>

        <Button
          nativeButton={false}
          render={<a href="#valoracion" />}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Valoración gratuita
        </Button>
      </div>
    </header>
  )
}

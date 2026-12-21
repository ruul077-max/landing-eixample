import { Building2, Mail, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight">
                Eixample<span className="text-primary">Prime</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Asesoramiento para vender tu vivienda en el Eixample de Barcelona.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Contacto</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="tel:+34627699054" className="transition-colors hover:text-foreground">
                  627 699 054
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Correo de contacto: [COMPLETAR]</span>
              </li>
              <li className="flex items-center gap-2">
                <a href="https://wa.me/34627699054" target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground" aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)">
                  Contactar por WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Enlaces</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li>
                <a href="#ventajas" className="transition-colors hover:text-foreground">
                  Ventajas
                </a>
              </li>
              <li>
                <a href="#proceso" className="transition-colors hover:text-foreground">
                  Proceso
                </a>
              </li>
              <li>
                <a href="#valoracion" className="transition-colors hover:text-foreground">
                  Valoración gratuita
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} EixamplePrime. Todos los derechos reservados.</p>
          <nav aria-label="Información legal">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              <li><a href="/aviso-legal" className="underline-offset-4 hover:text-foreground hover:underline">Aviso legal</a></li>
              <li><a href="/politica-privacidad" className="underline-offset-4 hover:text-foreground hover:underline">Privacidad</a></li>
              <li><a href="/politica-cookies" className="underline-offset-4 hover:text-foreground hover:underline">Cookies</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}

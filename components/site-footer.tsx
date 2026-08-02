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
              Especialistas en la venta de viviendas de lujo en el Eixample de Barcelona.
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
                <a href="mailto:ruul077@gmail.com" className="transition-colors hover:text-foreground">
                  ruul077@gmail.com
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

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} EixamplePrime. Todos los derechos reservados.</p>
          <p>Aviso legal · Política de privacidad</p>
        </div>
      </div>
    </footer>
  )
}

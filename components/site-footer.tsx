import { Building2, Mail, Phone } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold text-foreground">
                Eixample<span className="text-primary">Prime</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Asesoramiento para vender tu vivienda en el Eixample con una estrategia clara desde el primer día.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Contacto</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="tel:+34627699054" className="transition-colors hover:text-foreground">
                  627 699 054
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <a href="mailto:ruul077@gmail.com" className="transition-colors hover:text-foreground">ruul077@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <a href="https://wa.me/34627699054" target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground" aria-label="Escribir por WhatsApp (se abre en una pestaña nueva)">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              <li>
                <a href="/aviso-legal" className="transition-colors hover:text-foreground">
                  Aviso legal
                </a>
              </li>
              <li>
                <a href="/politica-privacidad" className="transition-colors hover:text-foreground">
                  Política de privacidad
                </a>
              </li>
              <li>
                <a href="/politica-cookies" className="transition-colors hover:text-foreground">
                  Política de cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} EixamplePrime. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

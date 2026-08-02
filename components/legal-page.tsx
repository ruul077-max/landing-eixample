import Link from "next/link"
import { ArrowLeft, Building2 } from "lucide-react"

type Section = {
  title: string
  body: string[]
}

export function LegalPage({
  title,
  updatedAt,
  sections,
}: {
  title: string
  updatedAt: string
  sections: Section[]
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-serif text-lg font-semibold">
            <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
            Eixample Prime
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
        <h1 className="text-balance font-serif text-3xl font-semibold tracking-tight md:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Última actualización: {updatedAt}</p>

        <div className="mt-10 flex flex-col gap-10">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-3">
              <h2 className="font-serif text-xl font-semibold">{section.title}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}

import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Aviso legal | Eixample Prime",
  description: "Información legal del titular del sitio web.",
}

export default function AvisoLegalPage() {
  return (
    <LegalPage
      title="Aviso legal"
      updatedAt="[COMPLETAR: fecha de revisión y publicación]"
      sections={[
        {
          title: "1. Datos identificativos del titular",
          body: [
            "En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los siguientes datos del titular de este sitio web:",
            "Titular / Razón social: [COMPLETAR: nombre o razón social].",
            "NIF / CIF: [COMPLETAR: NIF o CIF].",
            "Domicilio: [COMPLETAR: dirección postal completa].",
            "Correo electrónico de contacto: [COMPLETAR: correo de contacto del responsable].",
            "Teléfono: 627 699 054.",
            "Datos registrales (si procede): [COMPLETAR: registro mercantil, tomo, folio, hoja].",
          ],
        },
        {
          title: "2. Objeto",
          body: [
            "El presente aviso legal regula el uso del sitio web, que pone a disposición de los usuarios información sobre servicios de intermediación inmobiliaria para la venta de viviendas en el Eixample de Barcelona.",
          ],
        },
        {
          title: "3. Condiciones de uso",
          body: [
            "El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de las condiciones recogidas en este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos y servicios.",
          ],
        },
        {
          title: "4. Propiedad intelectual e industrial",
          body: [
            "Todos los contenidos del sitio web (textos, imágenes, logotipos y diseño) son titularidad de [COMPLETAR: titular] o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial.",
          ],
        },
        {
          title: "5. Responsabilidad",
          body: [
            "El titular no se hace responsable del uso indebido de los contenidos ni de los daños derivados del acceso al sitio web. Se reserva el derecho a modificar los contenidos sin previo aviso.",
          ],
        },
        {
          title: "6. Legislación aplicable",
          body: [
            "Este aviso legal se rige por la normativa española y de la Unión Europea aplicable. La jurisdicción será la que corresponda conforme a la normativa vigente, sin perjuicio de los derechos que asistan a las personas consumidoras.",
          ],
        },
      ]}
    />
  )
}

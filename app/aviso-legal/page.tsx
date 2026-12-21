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
      updatedAt="21 de diciembre de 2026"
      sections={[
        {
          title: "1. Datos identificativos del titular",
          body: [
            "En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los siguientes datos del titular de este sitio web:",
            "Titular / Razón social: Horizon Inmobiliaria Barcelona, S.L.",
            "NIF / CIF: B72563729.",
            "Domicilio: Diputación 188, puerta 15, 08011 Barcelona.",
            "Correo electrónico de contacto: ruul077@gmail.com.",
            "Teléfono: 627 699 054.",
          ],
        },
        {
          title: "2. Objeto",
          body: [
            "El presente aviso legal regula el uso del sitio web, que pone a disposición de los usuarios información sobre los servicios de valoración de viviendas y la posibilidad de solicitar información y una valoración orientativa.",
          ],
        },
        {
          title: "3. Condiciones de uso",
          body: [
            "El acceso y uso de este sitio web atribuye la condición de usuario e implica la aceptación de las condiciones establecidas en este aviso legal. El usuario se compromete a hacer un uso lícito, diligente y correcto de los contenidos y servicios, sin emplearlos para actividades contrarias a la ley, la moral, el orden público o los derechos de terceros.",
          ],
        },
        {
          title: "4. Propiedad intelectual e industrial",
          body: [
            "Todos los contenidos del sitio web (textos, imágenes, logotipos y diseño) son titularidad del titular del sitio web o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial.",
          ],
        },
        {
          title: "5. Responsabilidad",
          body: [
            "El titular no se hace responsable del uso indebido de los contenidos ni de los daños derivados del uso del sitio web o de la imposibilidad de acceder a él, salvo en los supuestos en los que la normativa aplicable disponga lo contrario.",
          ],
        },
        {
          title: "6. Legislación aplicable",
          body: [
            "Este aviso legal se rige por la normativa española y de la Unión Europea aplicable. La jurisdicción competente será la que corresponda conforme a dicha normativa.",
          ],
        },
      ]}
    />
  )
}

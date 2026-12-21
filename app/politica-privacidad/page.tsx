import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Política de privacidad | Eixample Prime",
  description: "Cómo tratamos y protegemos tus datos personales.",
}

export default function PoliticaPrivacidadPage() {
  return (
    <LegalPage
      title="Política de privacidad"
      updatedAt="[COMPLETAR: fecha de revisión y publicación]"
      sections={[
        {
          title: "1. Responsable del tratamiento",
          body: [
            "Responsable del tratamiento: [COMPLETAR: nombre y apellidos o razón social]. NIF/NIE/CIF: [COMPLETAR]. Domicilio: [COMPLETAR: dirección postal completa]. Correo de privacidad: [COMPLETAR: correo de contacto del responsable].",
            "Este sitio web se dirige a personas interesadas en solicitar información y una valoración inicial de una vivienda en el Eixample de Barcelona.",
          ],
        },
        {
          title: "2. Datos que recogemos",
          body: [
            "El formulario solicita nombre, teléfono y zona o calle de la vivienda. Puedes añadir, de forma opcional, un mensaje libre. No pedimos correo electrónico, documentación ni datos económicos. Para medir el uso del sitio, Vercel Web Analytics puede tratar datos técnicos como páginas visitadas, fecha y hora, referente, tipo de dispositivo, navegador, geolocalización aproximada y un identificador hash de corta duración. Consulta la Política de cookies para más información.",
          ],
        },
        {
          title: "3. Finalidad del tratamiento",
          body: [
            "Utilizamos la información para atender tu petición y, si procede, coordinar los siguientes pasos para una valoración inicial y la gestión de venta que solicites. No utilizaremos los datos de este formulario para enviarte publicidad.",
          ],
        },
        {
          title: "4. Legitimación",
          body: [
            "La base para utilizar los datos del formulario y responder a tu solicitud es el consentimiento que otorgas al marcar la casilla obligatoria. La comunicación a una inmobiliaria colaboradora se basa en el consentimiento opcional, que se solicita por separado y no condiciona el envío de la solicitud. Base jurídica de Vercel Web Analytics: [COMPLETAR: confirmar y documentar la base aplicable antes de publicar].",
            "Puedes retirar los consentimientos en cualquier momento. La retirada no afecta a la licitud del tratamiento previo.",
          ],
        },
        {
          title: "5. Conservación de los datos",
          body: [
            "Plazo de conservación: [COMPLETAR: periodo concreto durante el que se guardarán los datos para responder y dar seguimiento]. Después, se suprimirán o bloquearán durante los plazos legales aplicables. Define y aplica este periodo antes de publicar la política.",
          ],
        },
        {
          title: "6. Destinatarios",
          body: [
            "La solicitud se remite por correo electrónico al buzón operativo configurado por el responsable mediante Resend, proveedor de envío de correo. El sitio y la medición de visitas utilizan servicios de Vercel. Si marcas la casilla opcional, tus datos podrán comunicarse a [COMPLETAR: nombre legal, NIF y datos de contacto de la inmobiliaria colaboradora] para que te contacte y gestione la valoración y venta. Antes de publicar, verifica la lista de proveedores, los acuerdos de tratamiento, los países de tratamiento y las garantías aplicables a posibles transferencias internacionales.",
          ],
        },
        {
          title: "7. Tus derechos",
          body: [
            "Puedes solicitar el acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento, escribiendo a [COMPLETAR: correo de privacidad]. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
            "El responsable debe confirmar si se realizan transferencias internacionales a través de los proveedores utilizados y añadir la información aplicable antes de publicar esta política.",
          ],
        },
      ]}
    />
  )
}

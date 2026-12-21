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
      updatedAt="21 de diciembre de 2026"
      sections={[
        {
          title: "1. Responsable del tratamiento",
          body: [
            "Responsable del tratamiento: Horizon Inmobiliaria Barcelona, S.L. CIF: B72563729. Domicilio: Diputación 188, puerta 15, 08011 Barcelona. Correo de contacto y privacidad: ruul077@gmail.com.",
            "Este sitio web se dirige a personas interesadas en solicitar información y una valoración inicial de una vivienda en el Eixample de Barcelona.",
          ],
        },
        {
          title: "2. Datos que recogemos",
          body: [
            "El formulario solicita nombre, teléfono, zona aproximada de la vivienda y, opcionalmente, un mensaje. También se registran los consentimientos que marcas. No solicitamos datos especialmente protegidos.",
          ],
        },
        {
          title: "3. Finalidad del tratamiento",
          body: [
            "Utilizamos la información para responder a tu solicitud de valoración y, si procede, coordinar los siguientes pasos para una valoración inicial y la gestión de venta que solicites. No utilizaremos los datos de este formulario para enviarte publicidad.",
          ],
        },
        {
          title: "4. Legitimación",
          body: [
            "La base para utilizar los datos del formulario y responder a tu solicitud es el consentimiento que otorgas al marcar la casilla obligatoria de privacidad. La comunicación de tus datos a Horizon Inmobiliaria Barcelona, S.L. se basa en el consentimiento opcional y separado que solo se aplica si marcas expresamente esa casilla; no marcarla no impide enviar la solicitud. Vercel Web Analytics se utiliza para obtener estadísticas agregadas de visitas sin cookies publicitarias.",
            "Puedes retirar los consentimientos en cualquier momento. La retirada no afecta a la licitud del tratamiento previo.",
          ],
        },
        {
          title: "5. Conservación de los datos",
          body: [
            "Conservaremos los datos durante 12 meses desde el último contacto relacionado con tu solicitud. Transcurrido ese plazo, se suprimirán o bloquearán, salvo que una obligación legal exija conservarlos durante más tiempo.",
          ],
        },
        {
          title: "6. Destinatarios",
          body: [
            "La solicitud se remite por correo electrónico a ruul077@gmail.com mediante Resend, que actúa como encargado del tratamiento para el envío. Vercel actúa como encargado del tratamiento para el alojamiento del sitio y la medición agregada de visitas con Vercel Web Analytics. Si marcas la casilla opcional, tus datos podrán comunicarse a Horizon Inmobiliaria Barcelona, S.L. (CIF B72563729, Diputación 188, puerta 15, 08011 Barcelona) para que te contacte y gestione la valoración y la posible venta. Si no marcas esa casilla, no se realizará esa comunicación.",
          ],
        },
        {
          title: "7. Tus derechos",
          body: [
            "Puedes solicitar el acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar tu consentimiento, escribiendo a ruul077@gmail.com. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
          ],
        },
      ]}
    />
  )
}

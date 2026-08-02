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
      updatedAt="[COMPLETAR: fecha]"
      sections={[
        {
          title: "1. Responsable del tratamiento",
          body: [
            "Conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD), el responsable del tratamiento de tus datos es:",
            "Titular / Razón social: [COMPLETAR: nombre o razón social].",
            "NIF / CIF: [COMPLETAR: NIF o CIF].",
            "Domicilio: [COMPLETAR: dirección fiscal completa].",
            "Correo electrónico: ruul077@gmail.com.",
          ],
        },
        {
          title: "2. Datos que recogemos",
          body: [
            "A través del formulario de valoración recogemos los siguientes datos: nombre completo, teléfono, correo electrónico, dirección de la propiedad, tipo de vivienda y superficie.",
          ],
        },
        {
          title: "3. Finalidad del tratamiento",
          body: [
            "Los datos se utilizan para ponernos en contacto contigo, elaborar una valoración de tu propiedad y ofrecerte nuestros servicios de intermediación inmobiliaria. No se utilizarán para finalidades distintas sin tu consentimiento.",
          ],
        },
        {
          title: "4. Legitimación",
          body: [
            "La base legal para el tratamiento es el consentimiento del interesado, que otorga al marcar la casilla de aceptación del formulario, así como la aplicación de medidas precontractuales a petición del usuario.",
          ],
        },
        {
          title: "5. Conservación de los datos",
          body: [
            "Los datos se conservarán mientras exista interés mutuo o durante el tiempo necesario para cumplir con las obligaciones legales. Podrás solicitar su supresión en cualquier momento.",
          ],
        },
        {
          title: "6. Destinatarios",
          body: [
            "Tus datos no se cederán a terceros salvo obligación legal. Podrán ser tratados por proveedores de servicios (por ejemplo, el servicio de envío de correo) que actúan como encargados del tratamiento.",
          ],
        },
        {
          title: "7. Tus derechos",
          body: [
            "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad enviando un correo a ruul077@gmail.com. También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es).",
          ],
        },
      ]}
    />
  )
}

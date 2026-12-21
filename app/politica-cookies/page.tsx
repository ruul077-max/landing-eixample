import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Política de cookies | Eixample Prime",
  description: "Información sobre cookies y medición de visitas en este sitio web.",
}

export default function PoliticaCookiesPage() {
  return (
    <LegalPage
      title="Política de cookies"
      updatedAt="[COMPLETAR: fecha de revisión y publicación]"
      sections={[
        {
          title: "1. Qué son las cookies",
          body: [
            "Las cookies son pequeños archivos que un sitio web puede guardar en el navegador. También existen tecnologías similares para recordar información o medir el uso de un sitio.",
          ],
        },
        {
          title: "2. Cookies utilizadas en este sitio",
          body: [
            "Este sitio no instala cookies publicitarias ni cookies propias de análisis. En producción utiliza Vercel Web Analytics para obtener estadísticas agregadas de visitas. Según la documentación del proveedor, esta herramienta no utiliza cookies de terceros: genera un identificador hash a partir de la solicitud y lo descarta automáticamente después de 24 horas. Puede tratar datos técnicos como páginas visitadas, fecha y hora, referente, tipo de dispositivo, navegador y geolocalización aproximada.",
            "No se usan estos datos para crear perfiles publicitarios ni para identificarte directamente. Revisa la configuración y la versión de la herramienta antes de publicar para confirmar que esta descripción sigue siendo correcta.",
          ],
        },
        {
          title: "3. Cómo gestionar las cookies",
          body: [
            "Puedes configurar el navegador para bloquear o eliminar cookies. Como este sitio no instala cookies publicitarias o analíticas, no se muestra un panel de consentimiento de cookies. Bloquear tecnologías técnicas necesarias del navegador puede afectar al funcionamiento general de la web.",
          ],
        },
        {
          title: "4. Responsable y contacto",
          body: [
            "Responsable: [COMPLETAR: nombre o razón social]. NIF: [COMPLETAR: NIF]. Dirección: [COMPLETAR: dirección postal]. Correo de contacto: [COMPLETAR: correo de contacto del responsable]. Para más información sobre los datos personales, consulta la Política de privacidad.",
          ],
        },
      ]}
    />
  )
}

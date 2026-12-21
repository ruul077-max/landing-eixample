"use server"

import { Resend } from "resend"

// TEMPORAL (pruebas): enviando al correo de la cuenta de Resend para validar.
// Volver a "inmo2026@proton.me" cuando el dominio esté verificado en Resend.
const DESTINATION = "ruul077@gmail.com"

export type ValuationState = {
  status: "idle" | "success" | "error"
  message?: string
}

export async function sendValuation(
  _prevState: ValuationState,
  formData: FormData,
): Promise<ValuationState> {
  const nombre = String(formData.get("nombre") ?? "").trim()
  const telefono = String(formData.get("telefono") ?? "").trim()
  const zona = String(formData.get("zona") ?? "").trim()
  const mensaje = String(formData.get("mensaje") ?? "").trim()
  const consentimiento = formData.get("consentimiento") === "si"
  const cesion = formData.get("cesion") === "si"

  if (!consentimiento || !nombre || !telefono || !zona) {
    return { status: "error", message: "Completa los campos obligatorios y acepta la política de privacidad." }
  }

  if (nombre.length > 120 || telefono.length > 40 || zona.length > 120 || mensaje.length > 1000) {
    return { status: "error", message: "Uno de los campos supera la longitud permitida." }
  }

  if (!/^[+()0-9.\s-]{6,40}$/.test(telefono)) {
    return { status: "error", message: "Introduce un número de teléfono válido." }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return {
      status: "error",
      message: "El servicio de email no está configurado. Inténtalo más tarde.",
    }
  }

  const resend = new Resend(apiKey)

  // Once you verify a domain at resend.com/domains, set RESEND_FROM_EMAIL to an
  // address on that domain (e.g. "Valoraciones <valoraciones@tudominio.com>").
  // Until then, Resend's shared sender only delivers to the account owner.
  const fromAddress =
    process.env.RESEND_FROM_EMAIL || "Valoraciones Eixample <onboarding@resend.dev>"

  const rows: [string, string][] = [
    ["Nombre", nombre],
    ["Teléfono", telefono],
    ["Zona aproximada", zona],
    ["Mensaje", mensaje || "No indicado"],
    ["Consentimiento de comunicación a inmobiliaria colaboradora", cesion ? "Sí" : "No"],
  ]
  const escapeHtml = (value: string) =>
    value.replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[character] ?? character)

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f172a;">
      <h2 style="color:#0f172a;">Nueva solicitud de valoración</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px; border:1px solid #e2e8f0; background:#f8fafc; font-weight:bold; width:180px;">${escapeHtml(label)}</td>
            <td style="padding:8px 12px; border:1px solid #e2e8f0;">${escapeHtml(value)}</td>
          </tr>`,
          )
          .join("")}
      </table>
    </div>
  `

  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n")

  try {
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [DESTINATION],
      subject: "Nueva solicitud de valoración de vivienda",
      html,
      text,
    })

    if (error) {
      console.log("[v0] Resend error:", error)
      // Resend's shared sender can only deliver to the account owner. Detect
      // that specific case so we can tell the user exactly what to fix.
      const needsDomain =
        error.name === "validation_error" &&
        /verify a domain|your own email address/i.test(error.message ?? "")

      if (needsDomain) {
        return {
          status: "error",
          message:
            "Para enviar los avisos a inmo2026@proton.me hay que verificar un dominio en resend.com/domains y configurar RESEND_FROM_EMAIL con un remitente de ese dominio.",
        }
      }

      return { status: "error", message: "No se pudo enviar la solicitud. Inténtalo de nuevo." }
    }

    return { status: "success" }
  } catch (err) {
    console.log("[v0] Send valuation exception:", err)
    return { status: "error", message: "No se pudo enviar la solicitud. Inténtalo de nuevo." }
  }
}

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
  const email = String(formData.get("email") ?? "").trim()
  const direccion = String(formData.get("direccion") ?? "").trim()
  const tipo = String(formData.get("tipo") ?? "").trim()
  const metros = String(formData.get("metros") ?? "").trim()

  if (!nombre || !telefono || !email || !direccion || !tipo) {
    return { status: "error", message: "Faltan campos obligatorios." }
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
    ["Correo", email],
    ["Dirección", direccion],
    ["Tipo de vivienda", tipo],
    ["Superficie (m²)", metros || "No indicada"],
  ]

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f172a;">
      <h2 style="color:#0f172a;">Nueva solicitud de valoración</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 560px;">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px; border:1px solid #e2e8f0; background:#f8fafc; font-weight:bold; width:180px;">${label}</td>
            <td style="padding:8px 12px; border:1px solid #e2e8f0;">${value}</td>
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
      replyTo: email,
      subject: `Nueva valoración: ${direccion}`,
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

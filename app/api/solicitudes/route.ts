import { NextResponse } from 'next/server'
import { esMail, solicitudSchema } from '@/lib/landing/solicitud'

const ERROR_ENVIO = 'No pudimos enviar tu solicitud. Probá de nuevo en unos minutos.'

/** Recibe "Solicitar una presentación" y la manda por mail con Resend. */
export async function POST(req: Request) {
  const b = solicitudSchema.safeParse(await req.json().catch(() => null))
  if (!b.success) return NextResponse.json({ error: 'Revisá los datos del formulario.' }, { status: 400 })
  const s = b.data
  if (s.sitio) return NextResponse.json({ ok: true })

  const key = process.env.RESEND_API_KEY
  const to = process.env.SOLICITUDES_EMAIL
  if (!key || !to) {
    console.error('Solicitudes: falta RESEND_API_KEY o SOLICITUDES_EMAIL')
    return NextResponse.json({ error: ERROR_ENVIO }, { status: 503 })
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: process.env.SOLICITUDES_FROM || 'MarkeSys <onboarding@resend.dev>',
        to: to.split(',').map((t) => t.trim()).filter(Boolean),
        subject: `Solicitud de presentación: ${s.empresa}`,
        ...(esMail(s.contacto) ? { reply_to: s.contacto } : {}),
        text: [
          `Nombre: ${s.nombre}`,
          `Empresa: ${s.empresa}`,
          `Rubro: ${s.rubro}`,
          `Ciudad: ${s.ciudad}`,
          `Contacto: ${s.contacto}`,
          '',
          'Qué decisión quiere resolver:',
          s.decision || '(no lo completó)',
        ].join('\n'),
      }),
    })
    if (!res.ok) {
      console.error('Solicitudes: Resend respondió', res.status, (await res.text()).slice(0, 300))
      return NextResponse.json({ error: ERROR_ENVIO }, { status: 502 })
    }
  } catch (e) {
    console.error('Solicitudes: no se pudo contactar a Resend', e)
    return NextResponse.json({ error: ERROR_ENVIO }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}

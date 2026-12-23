import { NextResponse } from 'next/server'
import { z } from 'zod'
import { claveCorrecta, COOKIE_ACCESO, crearPase, DIAS_ACCESO, hayClave } from '@/lib/acceso'

export async function POST(req: Request) {
  const b = z.object({ clave: z.string().min(1).max(200) }).safeParse(await req.json().catch(() => null))
  if (!b.success) return NextResponse.json({ error: 'Escribí la clave.' }, { status: 400 })
  if (!hayClave()) {
    console.error('Acceso: falta APP_CLAVE')
    return NextResponse.json({ error: 'El acceso todavía no está configurado.' }, { status: 503 })
  }
  if (!claveCorrecta(b.data.clave)) {
    await new Promise((r) => setTimeout(r, 800)) // frena los intentos en cadena
    return NextResponse.json({ error: 'La clave no es correcta.' }, { status: 401 })
  }
  const res = NextResponse.json({ ok: true })
  res.cookies.set(COOKIE_ACCESO, crearPase(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: DIAS_ACCESO * 24 * 60 * 60,
  })
  return res
}

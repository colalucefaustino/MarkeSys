import { NextResponse, type NextRequest } from 'next/server'
import { accesoAbierto, COOKIE_ACCESO, paseValido } from '@/lib/acceso'
import { DEMO_BRAND_ID, DEMO_READONLY_MESSAGE } from '@/lib/demo/constants'

// Lo único que se ve sin clave. Cualquier ruta nueva queda cerrada hasta sumarla acá.
const PUBLICAS = new Set([
  '/',
  '/recorrido',
  '/entrar',
  '/login', // redirige a la landing (next.config.mjs)
  '/api/entrar',
  '/api/solicitudes',
  '/icon.png',
  '/apple-icon.png',
  '/markesys-mark.png',
  '/favicon.ico',
])

export async function proxy(request: NextRequest) {
  const ruta = request.nextUrl.pathname
  if (!PUBLICAS.has(ruta) && !accesoAbierto() && !paseValido(request.cookies.get(COOKIE_ACCESO)?.value)) {
    if (ruta.startsWith('/api/')) {
      return NextResponse.json({ error: 'Tu acceso venció. Volvé a entrar con la clave.' }, { status: 401 })
    }
    const url = new URL('/entrar', request.url)
    url.searchParams.set('volver', ruta)
    return NextResponse.redirect(url)
  }
  return ruta.startsWith('/api/') ? protegerDemo(request) : NextResponse.next()
}

// La marca de ejemplo es de solo lectura: cualquier escritura a la API que la mencione
// (en la URL o en el cuerpo) se corta acá, antes de tocar la base o gastar IA.
async function protegerDemo(request: NextRequest) {
  if (request.method === 'GET' || request.method === 'HEAD' || request.method === 'OPTIONS') return NextResponse.next()

  const inUrl = request.nextUrl.href.includes(DEMO_BRAND_ID)
  let inBody = false
  if (!inUrl) {
    const type = request.headers.get('content-type') ?? ''
    if (type.includes('json') || type.includes('text')) {
      inBody = (await request.clone().text()).includes(DEMO_BRAND_ID)
    }
  }
  if (inUrl || inBody) {
    return NextResponse.json({ error: DEMO_READONLY_MESSAGE, demo: true }, { status: 403 })
  }
  return NextResponse.next()
}

export const config = {
  // Todo menos los archivos compilados de Next y la medición de Vercel, que no tienen datos.
  matcher: ['/((?!_next/static/|_next/image|_vercel/).*)'],
}

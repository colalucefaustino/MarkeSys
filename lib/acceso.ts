import { createHmac, timingSafeEqual } from 'node:crypto'

// Una sola clave para toda la app, hasta que haya códigos de invitación.
// La landing y el recorrido son públicos; todo lo demás se corta en proxy.ts.

export const COOKIE_ACCESO = 'markesys_acceso'
export const DIAS_ACCESO = 30

const clave = () => process.env.APP_CLAVE?.trim() || ''
const firmar = (valor: string) => createHmac('sha256', valor).update('markesys-acceso-v1').digest('hex')

function iguales(a: string, b: string) {
  const x = Buffer.from(a)
  const y = Buffer.from(b)
  return x.length === y.length && timingSafeEqual(x, y)
}

/** Sin APP_CLAVE la app queda cerrada, salvo en desarrollo local. */
export const accesoAbierto = () => !clave() && process.env.NODE_ENV === 'development'
export const hayClave = () => !!clave()

export const claveCorrecta = (intento: string) => hayClave() && iguales(firmar(intento.trim()), firmar(clave()))

/** Lo que se guarda en la cookie. No es la clave; si la clave cambia, deja de servir. */
export const crearPase = () => firmar(clave())
export const paseValido = (pase: string | undefined) => hayClave() && !!pase && iguales(pase, crearPase())

/** Solo rutas internas, para no redirigir a otro sitio después de entrar. */
export const destinoSeguro = (ruta: string | undefined | null) => (ruta && /^\/(?![/\\])[^\\\s]*$/.test(ruta) ? ruta : '/app')

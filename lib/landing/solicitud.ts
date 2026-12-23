import { z } from 'zod'

const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const esMail = (v: string) => MAIL.test(v.trim())

/** Un mail, o un teléfono con código de área (8 dígitos o más). */
export function esContacto(v: string) {
  const t = v.trim()
  return esMail(t) || (/^[+\d\s().-]+$/.test(t) && t.replace(/\D/g, '').length >= 8)
}

export const ERROR_CONTACTO = 'Revisá el dato: tiene que ser un mail o un número con código de área.'

// Una sola línea: estos valores van en el asunto y en el cuerpo del mail.
const linea = (max: number) =>
  z
    .string()
    .transform((s) => s.replace(/\s+/g, ' ').trim())
    .pipe(z.string().min(1).max(max))

export const solicitudSchema = z.object({
  nombre: linea(100),
  empresa: linea(120),
  rubro: linea(100),
  ciudad: linea(100),
  contacto: linea(150).refine(esContacto, ERROR_CONTACTO),
  decision: z.string().trim().max(1500).optional().default(''),
  // Campo trampa: las personas no lo ven, los bots suelen completarlo.
  sitio: z.string().max(500).optional().default(''),
})

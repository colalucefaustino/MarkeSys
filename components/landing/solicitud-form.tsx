'use client'

import { useState, type FormEvent } from 'react'
import { ERROR_CONTACTO, esContacto } from '@/lib/landing/solicitud'

const CAMPO =
  'w-full rounded-[10px] border-[1.5px] border-[#A58D75] bg-white px-3.5 text-[17px] text-foreground caret-[#C2550F] aria-invalid:border-[#A32A14]'
const CAMPOS = [
  { name: 'nombre', label: 'Nombre', autoComplete: 'name', max: 100 },
  { name: 'empresa', label: 'Empresa', autoComplete: 'organization', max: 120 },
  { name: 'rubro', label: 'Rubro', autoComplete: 'off', max: 100 },
  { name: 'ciudad', label: 'Ciudad', autoComplete: 'address-level2', max: 100 },
]

export function Promesas({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-2 text-lg font-medium ${className}`}>
      <li>Te escribe uno de los creadores, apenas podamos.</li>
      <li>La presentación dura unos 20 minutos.</li>
      <li>No tiene costo.</li>
    </ul>
  )
}

export function SolicitudForm() {
  const [estado, setEstado] = useState<'editando' | 'enviando' | 'enviada'>('editando')
  const [errorContacto, setErrorContacto] = useState('')
  const [error, setError] = useState('')

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (estado === 'enviando') return
    const form = e.currentTarget
    const datos = Object.fromEntries(new FormData(form)) as Record<string, string>
    setError('')
    if (!esContacto(datos.contacto ?? '')) {
      setErrorContacto(ERROR_CONTACTO)
      form.querySelector<HTMLInputElement>('[name=contacto]')?.focus()
      return
    }
    setEstado('enviando')
    try {
      const res = await fetch('/api/solicitudes', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(datos),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error)
      setEstado('enviada')
    } catch (err) {
      const propio = err instanceof Error && !(err instanceof TypeError) && err.message
      setError(propio || 'No pudimos enviar tu solicitud. Revisá tu conexión y probá de nuevo.')
      setEstado('editando')
    }
  }

  if (estado === 'enviada') {
    return (
      <div role="status">
        <h3 className="text-[28px] leading-tight font-semibold">Recibimos tu solicitud</h3>
        <p className="mt-3 text-lg">Uno de los creadores te va a escribir apenas podamos para coordinar la presentación.</p>
      </div>
    )
  }

  return (
    <form onSubmit={enviar} className="grid gap-[18px] sm:grid-cols-2">
      {CAMPOS.map((c) => (
        <div key={c.name}>
          <label htmlFor={`f-${c.name}`} className="mb-1.5 block font-medium">
            {c.label}
          </label>
          <input id={`f-${c.name}`} name={c.name} autoComplete={c.autoComplete} maxLength={c.max} required className={`${CAMPO} h-12`} />
        </div>
      ))}
      <div className="sm:col-span-2">
        <label htmlFor="f-contacto" className="mb-1.5 block font-medium">
          Mail o WhatsApp
        </label>
        <input
          id="f-contacto"
          name="contacto"
          maxLength={150}
          required
          aria-invalid={!!errorContacto}
          aria-describedby="e-contacto"
          onInput={() => setErrorContacto('')}
          className={`${CAMPO} h-12`}
        />
        <p id="e-contacto" role="alert" className="text-base text-[#A32A14] not-empty:mt-1.5">
          {errorContacto}
        </p>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-decision" className="mb-1.5 block font-medium">
          ¿Qué decisión querés resolver? (opcional)
        </label>
        <textarea id="f-decision" name="decision" rows={3} maxLength={1500} className={`${CAMPO} resize-y py-3`} />
      </div>
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          No completar
          <input name="sitio" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="sm:col-span-2">
        <p role="alert" className="text-base text-[#A32A14] not-empty:mb-3">
          {error}
        </p>
        <button
          type="submit"
          disabled={estado === 'enviando'}
          className="min-h-13 w-full cursor-pointer rounded-lg bg-foreground text-[17px] font-semibold text-card hover:bg-foreground/90 disabled:cursor-wait disabled:opacity-70"
        >
          {estado === 'enviando' ? 'Enviando…' : 'Enviar solicitud'}
        </button>
      </div>
    </form>
  )
}

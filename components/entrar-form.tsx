'use client'

import { useState, type FormEvent } from 'react'

export function EntrarForm({ destino }: { destino: string }) {
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (enviando) return
    const form = e.currentTarget
    setEnviando(true)
    setError('')
    try {
      const res = await fetch('/api/entrar', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ clave: new FormData(form).get('clave') }),
      })
      if (res.ok) {
        window.location.assign(destino)
        return
      }
      setError((await res.json().catch(() => null))?.error ?? 'No pudimos verificar la clave. Probá de nuevo.')
    } catch {
      setError('No pudimos verificar la clave. Revisá tu conexión.')
    }
    setEnviando(false)
    form.querySelector('input')?.focus()
  }

  return (
    <form onSubmit={entrar}>
      <label htmlFor="clave" className="mb-1.5 block font-medium">
        Clave
      </label>
      <input
        id="clave"
        name="clave"
        type="password"
        autoComplete="current-password"
        maxLength={200}
        required
        aria-invalid={!!error}
        aria-describedby="error-clave"
        className="h-12 w-full rounded-[10px] border-[1.5px] border-[#A58D75] bg-white px-3.5 aria-invalid:border-[#A32A14]"
      />
      <p id="error-clave" role="alert" className="text-base text-[#A32A14] not-empty:mt-1.5">
        {error}
      </p>
      <button
        type="submit"
        disabled={enviando}
        className="mt-5 min-h-12 w-full cursor-pointer rounded-lg bg-foreground font-semibold text-card hover:bg-foreground/90 disabled:cursor-wait disabled:opacity-70"
      >
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}

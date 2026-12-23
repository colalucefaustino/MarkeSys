import Link from 'next/link'
import type { Metadata } from 'next'
import { EntrarForm } from '@/components/entrar-form'
import { Logo } from '@/components/logo'
import { destinoSeguro } from '@/lib/acceso'

export const metadata: Metadata = { title: 'Entrar | MarkeSys', robots: { index: false } }

export default async function EntrarPage({ searchParams }: { searchParams: Promise<{ volver?: string | string[] }> }) {
  const { volver } = await searchParams
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-6 py-12 text-[17px] text-foreground">
      <div className="w-full max-w-[420px]">
        <Link href="/" aria-label="MarkeSys, página principal" className="inline-block">
          <Logo />
        </Link>
        <div className="mt-6 rounded-3xl bg-card p-8">
          <h1 className="text-[28px] leading-tight font-semibold">Entrar</h1>
          <p className="mt-2 mb-6 text-[#5E4B3C]">El acceso es solo para el equipo y las empresas invitadas.</p>
          <EntrarForm destino={destinoSeguro(typeof volver === 'string' ? volver : null)} />
        </div>
        <p className="mt-5 text-[#5E4B3C]">
          ¿No tenés clave?{' '}
          <Link href="/#solicitar" className="font-medium text-foreground underline underline-offset-4">
            Solicitá una presentación
          </Link>
        </p>
      </div>
    </main>
  )
}

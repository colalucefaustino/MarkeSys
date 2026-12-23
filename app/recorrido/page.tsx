import Link from 'next/link'
import type { Metadata } from 'next'
import { Logo } from '@/components/logo'
import { Recorrido } from '@/components/landing/recorrido'

export const metadata: Metadata = {
  title: 'Recorrido de ejemplo | MarkeSys',
  description: 'Seis pasos para ver cómo una fábrica de muebles ficticia decide en qué enfocarse con MarkeSys.',
}

export default function RecorridoPage() {
  return (
    <div className="min-h-svh bg-background text-[17px] text-foreground">
      <header className="bg-card">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 px-6 py-4">
          <Link href="/" aria-label="MarkeSys, página principal">
            <Logo />
          </Link>
          <Link href="/" className="py-2.5 font-medium underline underline-offset-4">
            Volver a la página principal
          </Link>
        </div>
      </header>
      <Recorrido />
    </div>
  )
}

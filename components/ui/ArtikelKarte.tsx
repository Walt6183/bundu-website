import Link from 'next/link'
import { artikelRoute, datumLesbar, type Artikel } from '@/lib/artikel'

// Karte für Übersicht und Startseite: Rubrik, Titel (ganze Karte ist Link), Teaser, Datum.
export default function ArtikelKarte({ artikel, titelEbene = 'h3' }: { artikel: Artikel; titelEbene?: 'h2' | 'h3' }) {
  const Titel = titelEbene
  return (
    <article className="relative flex flex-col gap-2 rounded-lg bg-grey-light p-4 shadow-[0_8px_24px_rgba(15,32,64,0.16)] transition-shadow focus-within:shadow-[0_0_0_2px_#0F2040,0_8px_24px_rgba(15,32,64,0.16)] hover:shadow-[0_0_0_2px_#0F2040,0_8px_24px_rgba(15,32,64,0.16)] md:p-6">
      <p className="font-heading text-sm font-semibold uppercase tracking-wide text-teal">{artikel.rubrik}</p>
      <Titel className="text-[1.125rem] md:text-[1.25rem]">
        <Link href={artikelRoute(artikel.slug)} className="no-underline after:absolute after:inset-0 hover:underline hover:underline-offset-4">
          {artikel.titel}
        </Link>
      </Titel>
      <p>{artikel.teaser}</p>
      <p className="mt-auto pt-1 text-sm text-grey-mid">
        <time dateTime={artikel.datum}>{datumLesbar(artikel.datum)}</time>
      </p>
    </article>
  )
}

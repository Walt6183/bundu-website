import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import ArtikelKarte from '@/components/ui/ArtikelKarte'
import ArtikelText from '@/components/ui/ArtikelText'
import { SEITE1, WISSEN } from '@/content/texte'
import { artikel, artikelRoute, datumLesbar, veroeffentlicht, WISSEN_ROUTE } from '@/lib/artikel'

// Nur veröffentlichte Artikel werden gebaut, jede andere Adresse unter /wissen-impulse/ ergibt 404.
export const dynamicParams = false

export function generateStaticParams() {
  return veroeffentlicht().map((a) => ({ slug: a.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = artikel((await params).slug)
  if (!a) return {}
  return {
    title: { absolute: `${a.titel} | ${WISSEN.h1} | B&U BundU®` },
    description: a.teaser,
    alternates: { canonical: artikelRoute(a.slug) },
    openGraph: { type: 'article', title: a.titel, description: a.teaser, publishedTime: a.datum, authors: [a.autor] },
  }
}

export default async function ArtikelSeite({ params }: Props) {
  const a = artikel((await params).slug)
  if (!a) notFound()
  const weitere = veroeffentlicht()
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.rubrik === a.rubrik) - Number(x.rubrik === a.rubrik))
    .slice(0, 2)
  return (
    <>
      <Navigation bereich="weiche" />
      <main className="bg-white">
        <article className="container-b py-12 lg:py-16">
          <p className="mb-6">
            <Link href={WISSEN_ROUTE} className="textlink">
              {WISSEN.zurueck}
            </Link>
          </p>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-teal">{a.rubrik}</p>
          <h1 className="mt-2 max-w-[24ch] text-[1.75rem] lg:text-[2.5rem]">{a.titel}</h1>
          <p className="mt-3 mb-8 text-grey-mid">
            {a.autor} · <time dateTime={a.datum}>{datumLesbar(a.datum)}</time>
          </p>
          <ArtikelText artikel={a} />
          {a.slug === 'wenn-es-abends-kracht' && (
            <aside className="mt-8 max-w-[800px] rounded-lg bg-[#edf8fa] p-6">
              <h2 className="text-xl">Zum Weiterhören</h2>
              <p className="mt-2">Wie viel Rhythmus braucht ein Kind? In «Familien Radar» sprechen Esther und ich über wiederkehrende Abläufe im Alltag.</p>
              <a className="textlink mt-3 inline-block" href="https://letscast.fm/sites/familien-radar-b-u-bundu-online-6f440f6d/episode/tagesstruktur">«Tagesstruktur» auf LetsCast hören</a>
            </aside>
          )}
        </article>
        {weitere.length ? (
          <section className="container-b pb-12 lg:pb-16" aria-labelledby="weitere">
            <div className="border-t border-navy/20 pt-12">
              <h2 id="weitere" className="text-[1.375rem] lg:text-[1.75rem]">
                {WISSEN.weitere}
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {weitere.map((x) => (
                  <ArtikelKarte key={x.slug} artikel={x} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <Footer {...SEITE1.fuss} />
    </>
  )
}
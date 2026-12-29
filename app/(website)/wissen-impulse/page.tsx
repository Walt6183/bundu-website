import type { Metadata } from 'next'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import ArtikelKarte from '@/components/ui/ArtikelKarte'
import { SEITE1, WISSEN } from '@/content/texte'
import { RUBRIKEN, veroeffentlicht, WISSEN_ROUTE } from '@/lib/artikel'

export const metadata: Metadata = {
  title: { absolute: WISSEN.title },
  description: WISSEN.description,
  alternates: { canonical: WISSEN_ROUTE },
}

// Übersicht: Einleitung, dann je Rubrik die Artikel. Leere Rubriken erscheinen nicht (keine angekündigten Karten).
export default function WissenImpulse() {
  const liste = veroeffentlicht()
  return (
    <>
      <Navigation bereich="weiche" />
      <main className="bg-white">
        <div className="container-b py-12 lg:py-16">
          <h1 className="text-[2rem] lg:text-[2.5rem]">{WISSEN.h1}</h1>
          <p className="mt-2 font-heading text-lg font-semibold text-navy">{WISSEN.unterzeile}</p>
          <p className="mt-4 max-w-[800px]">{WISSEN.einleitung}</p>
          {RUBRIKEN.map((r) => {
            const inRubrik = liste.filter((a) => a.rubrik === r)
            if (!inRubrik.length) return null
            return (
              <section key={r} className="mt-12" aria-labelledby={`rubrik-${r}`}>
                <h2 id={`rubrik-${r}`} className="text-[1.375rem] lg:text-[1.75rem]">
                  {r}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {inRubrik.map((a) => (
                    <ArtikelKarte key={a.slug} artikel={a} />
                  ))}
                </div>
                {r === 'Familienalltag' && (
                  <p className="mt-6"><a className="textlink" href="/eltern/#familien-radar">Zum Elternpodcast Familien Radar</a></p>
                )}
              </section>
            )
          })}
        </div>
      </main>
      <Footer {...SEITE1.fuss} />
    </>
  )
}
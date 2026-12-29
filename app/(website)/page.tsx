import FamilienRadar from '@/components/ui/FamilienRadar'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import Buehne from '@/components/ui/Buehne'
import Foto from '@/components/ui/Foto'
import Tuer from '@/components/ui/Tuer'
import Personenzeile from '@/components/ui/Personenzeile'
import ReferenzenWechsel from '@/components/ui/ReferenzenWechsel'
import ArtikelKarte from '@/components/ui/ArtikelKarte'
import Knopf from '@/components/ui/Knopf'
import T from '@/components/ui/T'
import { FOTO, LINKS, SEITE1 as S, WISSEN } from '@/content/texte'
import { referenzenStart } from '@/lib/referenzen'
import { veroeffentlicht, WISSEN_ROUTE } from '@/lib/artikel'

export const metadata: Metadata = {
  title: { absolute: S.title },
  description: S.description,
  alternates: { canonical: '/' },
}

export default function Weiche() {
  // Wissen & Impulse: die drei jüngsten veröffentlichten Beiträge. Ohne Beitrag entfällt der Abschnitt.
  const neueste = veroeffentlicht().slice(0, 3)
  return (
    <>
      <Navigation bereich="weiche" />
      <main>
        <Buehne
          kopf={
            <h1 className="max-w-[40ch] text-[1.375rem] lg:text-[2rem]">
              <T>{S.h1}</T>
            </h1>
          }
          karten={
            <div className="grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-4">
              <Tuer schild={S.tuer1.schild} cta={S.tuer1.cta} href={LINKS.eltern} knopfUnten>
                <p className="font-semibold text-navy">
                  <T>{S.tuer1.angebot}</T>
                </p>
                <p>
                  <T>{S.tuer1.satz}</T>
                </p>
              </Tuer>
              <Tuer schild={S.tuer2.schild} cta={S.tuer2.cta} href={LINKS.fachwelt} knopfUnten>
                <p className="font-semibold text-navy">
                  <T>{S.tuer2.angebote}</T>
                </p>
                <p>
                  <T>{S.tuer2.satz}</T>
                </p>
              </Tuer>
            </div>
          }
        />

        <section className="container-b py-12">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
            <div className="flex w-full max-w-[320px] shrink-0 flex-col gap-3">
              <div className="w-[200px] rounded-lg bg-grey-light">
                <Foto
                  foto={FOTO.business}
                  sizes="200px"
                  className="h-auto w-[200px] rounded-lg"
                />
              </div>
              <Personenzeile />
            </div>
            <div className="flex max-w-[800px] flex-col gap-3">
              <p className="font-heading text-xl font-semibold text-navy">
                <T>{S.achse.satz}</T>
              </p>
              <p>
                <Link href={LINKS.person} className="textlink">
                  {S.achse.link}
                </Link>
              </p>
            </div>
          </div>
        </section>

        {neueste.length ? (
          <section className="bg-white" aria-labelledby="wissen-impulse">
            <div className="container-b pb-12 lg:pb-16">
              <div className="border-t border-navy/20 pt-12 lg:pt-16">
              <h2 id="wissen-impulse" className="text-[1.375rem] lg:text-[2rem]">
                {WISSEN.h1}
              </h2>
              <p className="mt-3 max-w-[800px]">
                <T>{WISSEN.einleitung}</T>
              </p>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {neueste.map((a) => (
                  <ArtikelKarte key={a.slug} artikel={a} />
                ))}
              </div>
              <p className="mt-6">
                <Knopf href={WISSEN_ROUTE} zweite>
                  {WISSEN.cta}
                </Knopf>
              </p>
              </div>
            </div>
          </section>
        ) : null}

        <FamilienRadar kurz />

        {/* Weiss wie jeder letzte Abschnitt (hebt sich vom Fuss ab), zum Porträt trennt eine feine Linie. */}
        <section className="bg-white">
          <div className="container-b pb-12 lg:pb-16">
            <div className="border-t border-navy/20 pt-12 lg:pt-16">
              <ReferenzenWechsel eintraege={referenzenStart()} hell={false} />
            </div>
          </div>
        </section>
      </main>
      <Footer {...S.fuss} />
    </>
  )
}
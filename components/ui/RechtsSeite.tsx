import Script from 'next/script'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import { PRIVACYBEE } from '@/content/konfig'
import { IMPRESSUM } from '@/content/impressum'
import T from '@/components/ui/T'
import { SEITE1 } from '@/content/texte'

// Jede Seite lädt nur das zugehörige PrivacyBee-Widget.
export default function RechtsSeite({ art }: { art: 'impressum' | 'datenschutz' }) {
  return (
    <>
      <Navigation bereich="weiche" />
      <main className="bg-white">
        <div className="container-b py-12 lg:py-16">
          {art === 'impressum' ? (
            <>
              <Script src={PRIVACYBEE.impressumSkript} strategy="afterInteractive" />
              {/* PrivacyBee verwaltet das Element selbst. Bei erneuter Navigation darf React
                  daran keine internen Eigenschaften setzen. Nur feste Werte aus konfig.ts. */}
              <div
                className="peer"
                dangerouslySetInnerHTML={{
                  __html: `<imprint-widget data-website-id="${PRIVACYBEE.websiteId}" lang="${PRIVACYBEE.sprache}"></imprint-widget>`,
                }}
              />
              <div className="peer-has-[imprint-widget:defined]:hidden">
                <h1 className="mb-8 text-[2rem] lg:text-[2.5rem]">{IMPRESSUM.h1}</h1>
                <div className="flex max-w-[800px] flex-col gap-6">
                  {IMPRESSUM.absaetze.map((zeilen, i) => (
                    <p key={i}>
                      {zeilen.map((z, j) => (
                        <span key={j} className="block">
                          {z.split(/(CHE-[\d.]+)/).map((t, k) =>
                            k % 2 === 1 ? (
                              <span key={k} className="nowrap">
                                {t}
                              </span>
                            ) : (
                              <T key={k} bind={false}>
                                {t}
                              </T>
                            ),
                          )}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <h1 className="mb-8 text-[2rem] lg:text-[2.5rem]">Datenschutz</h1>
              <section id="podcast" className="mb-8 max-w-[800px] scroll-mt-24">
                <h2 className="mb-3 text-xl">Podcast «Familien Radar»</h2>
                <p>Erst wenn du die Wiedergabe startest, ruft dein Browser die Audiodatei bei LetsCast ab. Dabei erhält LetsCast deine IP-Adresse und technische Angaben zu deinem Browser. Wenn du den Spotify-Link öffnest, wechselst du zu Spotify.</p>
              </section>
              <Script src={PRIVACYBEE.datenschutzSkript} strategy="afterInteractive" />
              <privacybee-widget website-id={PRIVACYBEE.websiteId} type="dsg" lang={PRIVACYBEE.sprache}></privacybee-widget>
            </>
          )}
        </div>
      </main>
      <Footer {...SEITE1.fuss} />
    </>
  )
}
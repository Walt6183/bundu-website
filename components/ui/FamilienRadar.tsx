import PodcastCover from './PodcastCover'
import { letscast, podcast, spotify } from '@/lib/podcast'
import PodcastPlayer from './PodcastPlayer'

export default async function FamilienRadar({ kurz = false }: { kurz?: boolean }) {
  const folge = await podcast()
  const spotifyLink = <a className="font-semibold text-navy underline underline-offset-4 hover:text-[#006e83]" href={spotify}>Alle Folgen auf Spotify</a>
  if (kurz) return (
    <section className="container-b pb-12 lg:pb-16">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-lg bg-[#edf8fa] p-6 lg:p-10">
        <PodcastCover src={folge?.cover} klein />
        <div className="min-w-0 max-w-xl flex-auto wrap-anywhere">
          <h2 className="text-2xl">Lieber hören als lesen?</h2>
          <p className="mt-2">Familien Radar{folge ? `: «${folge.title}»` : ', der Podcast für Eltern'}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a className="rounded-lg bg-[#006e83] px-5 py-3 font-semibold text-white hover:bg-navy" href="/eltern/#familien-radar">Jetzt anhören</a>
          {spotifyLink}
        </div>
      </div>
    </section>
  )
  return (
    <section id="familien-radar" aria-labelledby="radar-titel" className="scroll-mt-24 bg-[#edf8fa]">
      <div className="container-b grid items-center gap-6 py-12 md:grid-cols-[30%_1fr] md:gap-12 lg:py-16">
        <PodcastCover src={folge?.cover} />
        <div className="min-w-0 max-w-2xl wrap-anywhere">
          <h2 id="radar-titel" className="text-2xl lg:text-[2rem]">Familien Radar</h2>
          <p className="mt-3"><strong>Kinder verstehen. Grenzen setzen. In Beziehung bleiben.</strong><br /> Jeden Mittwoch sprechen Esther und ich über Fragen aus dem Familienalltag.</p>
          {folge ? <>
            <h3 className="mt-6 text-xl lg:text-2xl">{folge.title}</h3>
            {folge.subtitle && <p className="mt-1">{folge.subtitle}</p>}
            <p className="mt-2 text-sm">{folge.date}</p>
            <PodcastPlayer key={folge.src} src={folge.src} dauer={folge.duration} link={letscast} />
            <p className="mb-4 text-sm">Beim Abspielen lädt dein Browser die Folge von <a className="underline" href="/datenschutz/#podcast">LetsCast</a>.</p>
          </> : <p className="my-4"><a href={letscast} className="textlink">Aktuelle Folge auf LetsCast hören</a></p>}
          {spotifyLink}
        </div>
      </div>
    </section>
  )
}

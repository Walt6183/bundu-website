import fs from 'node:fs'
import path from 'node:path'

// Wissen & Impulse: Artikel liegen als Markdown in content/artikel/ (eine Datei je Artikel, Kopf zwischen ---).
// Sichtbar ist nur, was `status: veroeffentlicht` trägt. Entwürfe bleiben im Repo, erscheinen aber nirgends.
// Ein Artikel geht live, indem der Status geändert, der Pull Request zusammengeführt und in hPanel neu gebaut wird.

export const RUBRIKEN = ['Familienalltag', 'Pädagogische Praxis', 'Kinderschutz'] as const
export type Rubrik = (typeof RUBRIKEN)[number]

export type Block =
  | { art: 'h2'; text: string }
  | { art: 'p'; text: string }
  | { art: 'ul'; punkte: string[] }
  | { art: 'ol'; punkte: string[] }

export type Artikel = {
  titel: string
  slug: string
  datum: string // JJJJ-MM-TT
  rubrik: Rubrik
  zielgruppe: string
  autor: string
  status: 'veroeffentlicht' | 'entwurf'
  teaser: string
  bloecke: Block[]
}

const ORDNER = path.join(process.cwd(), 'content', 'artikel')
const PFLICHT = ['titel', 'slug', 'datum', 'rubrik', 'zielgruppe', 'autor', 'status', 'teaser'] as const

function lesen(datei: string): Artikel {
  const roh = fs.readFileSync(path.join(ORDNER, datei), 'utf8')
  const m = roh.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!m) throw new Error('Artikel ohne Kopf: ' + datei)
  const kopf: Record<string, string> = {}
  for (const zeile of m[1].split('\n')) {
    const i = zeile.indexOf(':')
    if (i > 0) kopf[zeile.slice(0, i).trim()] = zeile.slice(i + 1).trim()
  }
  for (const f of PFLICHT) if (!kopf[f]) throw new Error(`Artikel ${datei}: Feld «${f}» fehlt`)
  if (!(RUBRIKEN as readonly string[]).includes(kopf.rubrik)) throw new Error(`Artikel ${datei}: unbekannte Rubrik «${kopf.rubrik}»`)
  if (kopf.status !== 'veroeffentlicht' && kopf.status !== 'entwurf') throw new Error(`Artikel ${datei}: Status muss «veroeffentlicht» oder «entwurf» sein`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(kopf.datum)) throw new Error(`Artikel ${datei}: Datum als JJJJ-MM-TT`)
  if (!/^[a-z0-9-]+$/.test(kopf.slug)) throw new Error(`Artikel ${datei}: Slug nur a–z, 0–9 und -`)
  return { ...(kopf as Omit<Artikel, 'bloecke'>), bloecke: bloeckeAus(m[2]) } as Artikel
}

// Absätze, Zwischentitel (##), Listen (- und 1.). Mehr braucht ein Artikel nicht.
function bloeckeAus(text: string): Block[] {
  const bloecke: Block[] = []
  for (const absatz of text.trim().split(/\n\s*\n/)) {
    const zeilen = absatz.split('\n').map((z) => z.trim()).filter(Boolean)
    if (!zeilen.length) continue
    if (zeilen[0].startsWith('## ')) {
      bloecke.push({ art: 'h2', text: zeilen[0].slice(3) })
      if (zeilen.length > 1) bloecke.push({ art: 'p', text: zeilen.slice(1).join(' ') })
    } else if (zeilen.every((z) => z.startsWith('- '))) {
      bloecke.push({ art: 'ul', punkte: zeilen.map((z) => z.slice(2)) })
    } else if (zeilen.every((z) => /^\d+\. /.test(z))) {
      bloecke.push({ art: 'ol', punkte: zeilen.map((z) => z.replace(/^\d+\. /, '')) })
    } else {
      bloecke.push({ art: 'p', text: zeilen.join(' ') })
    }
  }
  return bloecke
}

function alle(): Artikel[] {
  const liste = fs.readdirSync(ORDNER).filter((d) => d.endsWith('.md')).map(lesen)
  const slugs = new Set<string>()
  for (const a of liste) {
    if (slugs.has(a.slug)) throw new Error('Slug doppelt: ' + a.slug)
    slugs.add(a.slug)
  }
  return liste.sort((a, b) => b.datum.localeCompare(a.datum))
}

export function veroeffentlicht(): Artikel[] {
  return alle().filter((a) => a.status === 'veroeffentlicht')
}

export function artikel(slug: string): Artikel | undefined {
  return veroeffentlicht().find((a) => a.slug === slug)
}

export const WISSEN_ROUTE = '/wissen-impulse/'
export const artikelRoute = (slug: string) => `${WISSEN_ROUTE}${slug}/`

export function datumLesbar(iso: string): string {
  const [j, m, t] = iso.split('-').map(Number)
  return new Date(Date.UTC(j, m - 1, t)).toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

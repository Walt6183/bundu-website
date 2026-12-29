import { XMLParser } from 'fast-xml-parser'
import { unstable_cache } from 'next/cache'

const id = 'familien-radar-b-u-bundu-online-6f440f6d'
export const letscast = `https://letscast.fm/sites/${id}`
export const spotify = 'https://open.spotify.com/show/0XxS4OoBxWEFfCtYpoRg1X'

type Item = {
  title: string
  pubDate: string
  enclosure?: { '@_url': string; '@_type': string }
  'itunes:image'?: { '@_href'?: string }
  'itunes:subtitle'?: string
  'itunes:duration'?: string
}

export function neuesteFolge(xml: string, now = Date.now()) {
  const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false, isArray: (_, path) => path === 'rss.channel.item' })
  const items: Item[] = parser.parse(xml).rss.channel.item
  for (const item of items.sort((a,b) => Date.parse(b.pubDate) - Date.parse(a.pubDate))) {
    const date = Date.parse(item.pubDate)
    const src = item.enclosure?.['@_url']
    if (!Number.isFinite(date) || date > now || !item.title || !src || !item.enclosure?.['@_type']?.startsWith('audio/')) continue
    if (!URL.canParse(src) || !/^https:\/\/([a-z0-9-]+\.)*letscast\.fm\//i.test(src)) continue
    const sub = item['itunes:subtitle'] || ''
    return {
      title: item.title, src,
      cover: item['itunes:image']?.['@_href']?.startsWith('https://lcdn.letscast.fm/media/podcast/eb96bcf8/episode/')
        ? item['itunes:image']['@_href'] : undefined,
      subtitle: sub === 'Wie viel Rhythmus braucht ein Kind' ? sub + '?' : sub,
      date: new Intl.DateTimeFormat('de-CH', { dateStyle: 'long', timeZone: 'Europe/Zurich' }).format(date),
      duration: item['itunes:duration']?.replace(/^00:/, '') || '',
    }
  }
  throw new Error('Keine abspielbare Folge')
}

// Nur erfolgreiche, geprüfte Ergebnisse speichern. Bei Fehlern bleibt der vorige Eintrag gültig.
const laden = unstable_cache(async () => {
  const response = await fetch(`https://letscast.fm/podcasts/${id}/feed`, {
    cache: 'no-store', signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`LetsCast: ${response.status}`)
  return neuesteFolge(await response.text())
}, ['familien-radar-v1'], { revalidate: 900 })

export async function podcast() {
  try { return await laden() }
  catch { return null }
}

import type { MetadataRoute } from 'next'
import { ROUTEN } from '@/lib/seiten'
import { artikelRoute, veroeffentlicht, WISSEN_ROUTE } from '@/lib/artikel'

const BASIS = (process.env.SITE_URL || 'https://bundu.ch').replace(/\/$/, '')
const ALLE = ['/', '/fachwelt/', '/fachwelt/fachpersonen/online-coaching/', ...ROUTEN, WISSEN_ROUTE, ...veroeffentlicht().map((a) => artikelRoute(a.slug)), '/impressum/', '/datenschutz/']

export default function sitemap(): MetadataRoute.Sitemap {
  return Array.from(new Set(ALLE)).map((r) => ({ url: BASIS + r }))
}

import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import type { Artikel, Block } from '@/lib/artikel'

// Zeilenauszeichnung: **fett**, _kursiv_ oder *kursiv*, [Text](Adresse). Verschachtelt erlaubt (fett mit kursivem Titel).
const MUSTER = /(\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|_([^_]+)_|\*([^*]+)\*)/

function zeile(text: string, schluessel = 'z'): ReactNode[] {
  const teile: ReactNode[] = []
  let rest = text
  let n = 0
  while (rest) {
    const m = rest.match(MUSTER)
    if (!m || m.index === undefined) {
      teile.push(<Fragment key={`${schluessel}-${n++}`}>{rest}</Fragment>)
      break
    }
    if (m.index > 0) teile.push(<Fragment key={`${schluessel}-${n++}`}>{rest.slice(0, m.index)}</Fragment>)
    const k = `${schluessel}-${n++}`
    if (m[2] !== undefined) {
      teile.push(<strong key={k} className="font-semibold text-navy">{zeile(m[2], k)}</strong>)
    } else if (m[3] !== undefined) {
      const href = m[4]
      teile.push(
        /^https?:\/\//.test(href) ? (
          <a key={k} href={href} target="_blank" rel="noopener noreferrer" className="textlink">
            {zeile(m[3], k)}
          </a>
        ) : (
          <Link key={k} href={href} className="textlink">
            {zeile(m[3], k)}
          </Link>
        ),
      )
    } else {
      teile.push(<em key={k}>{zeile(m[5] ?? m[6], k)}</em>)
    }
    rest = rest.slice(m.index + m[0].length)
  }
  return teile
}

function BlockAnzeige({ b, i }: { b: Block; i: number }) {
  if (b.art === 'h2') return <h2 className="mt-6 text-[1.25rem] lg:text-[1.5rem]">{b.text}</h2>
  if (b.art === 'ul')
    return (
      <ul className="flex list-disc flex-col gap-2 pl-6">
        {b.punkte.map((p, j) => (
          <li key={j}>{zeile(p, `${i}-${j}`)}</li>
        ))}
      </ul>
    )
  if (b.art === 'ol')
    return (
      <ol className="flex list-decimal flex-col gap-3 pl-6 text-[0.9375rem]">
        {b.punkte.map((p, j) => (
          <li key={j}>{zeile(p, `${i}-${j}`)}</li>
        ))}
      </ol>
    )
  return <p>{zeile(b.text, String(i))}</p>
}

export default function ArtikelText({ artikel }: { artikel: Artikel }) {
  return (
    <div className="flex max-w-[720px] flex-col gap-4 break-words">
      {artikel.bloecke.map((b, i) => (
        <BlockAnzeige key={i} b={b} i={i} />
      ))}
    </div>
  )
}

"use client"

import Image from 'next/image'
import { useState } from 'react'

export default function PodcastCover({ src, klein }: { src?: string; klein?: boolean }) {
  const [failed, setFailed] = useState<string>()
  return <Image src={src && failed !== src ? src : '/familien-radar-1c.webp'}
    alt="" width={800} height={800} onError={() => setFailed(src)}
    sizes={klein ? '104px' : '(min-width: 768px) 320px, 170px'}
    className={klein ? 'w-[104px] rounded-lg' : 'w-[170px] rounded-lg md:w-full md:max-w-80'} />
}

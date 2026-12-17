'use client'

import { useState } from 'react'
import Image, { type ImageProps } from 'next/image'

export interface DeckPhoto {
  src: ImageProps['src']
  alt: string
}

// Posição de cada carta conforme a profundidade (0 = topo): giro e
// deslocamento em repouso e com o baralho "aberto" (hover).
const slots = [
  { r: 3, x: '0%', hr: 4, hx: '0%' },
  { r: -5, x: '-3%', hr: -8, hx: '-9%' },
  { r: 9, x: '4%', hr: 13, hx: '10%' },
  { r: -10, x: '-5%', hr: -15, hx: '-14%' },
  { r: 13, x: '6%', hr: 19, hx: '16%' },
  { r: -2, x: '1%', hr: -3, hx: '-4%' },
]

const LEAVE_MS = 300

export function PhotoDeck({ photos }: { photos: Array<DeckPhoto> }) {
  let [order, setOrder] = useState(() => photos.map((_, index) => index))
  let [leaving, setLeaving] = useState(false)

  function next() {
    if (leaving) return
    setLeaving(true)
    window.setTimeout(() => {
      setOrder((current) => [...current.slice(1), current[0]])
      setLeaving(false)
    }, LEAVE_MS)
  }

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={next}
        aria-label="Mostrar a próxima foto"
        className="group relative aspect-4/5 w-full max-w-xs cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-teal-500 lg:max-w-sm"
      >
        {order.map((photoIndex, depth) => {
          let photo = photos[photoIndex]
          let slot = slots[depth % slots.length]
          let isLeaving = leaving && depth === 0
          let style = {
            zIndex: photos.length - depth,
            '--r': isLeaving ? '-14deg' : `${slot.r}deg`,
            '--x': isLeaving ? '-115%' : slot.x,
            '--hr': isLeaving ? '-14deg' : `${slot.hr}deg`,
            '--hx': isLeaving ? '-115%' : slot.hx,
          } as React.CSSProperties

          return (
            <div
              key={photoIndex}
              style={style}
              aria-hidden={depth !== 0}
              className="absolute inset-0 translate-x-(--x) rotate-(--r) overflow-hidden rounded-2xl bg-zinc-100 shadow-lg ring-1 shadow-zinc-800/10 ring-zinc-900/5 transition-[translate,rotate] duration-300 ease-out group-hover:translate-x-(--hx) group-hover:rotate-(--hr) motion-reduce:transition-none dark:bg-zinc-800 dark:shadow-black/40 dark:ring-white/10"
            >
              {/* Cartas mais fundas ficam escondidas: só carregam ao subir. */}
              {depth < slots.length && (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(min-width: 1024px) 24rem, 20rem"
                  className="h-full w-full object-cover"
                  priority={photoIndex === 0}
                />
              )}
            </div>
          )
        })}
      </button>
      <p className="mt-14 text-xs text-zinc-500 dark:text-zinc-400">
        Clique nas fotos para embaralhar
      </p>
    </div>
  )
}

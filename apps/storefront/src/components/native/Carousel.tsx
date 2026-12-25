'use client'

import { cn } from '@/lib/utils'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

export default function Carousel({ images }: { images: string[] }) {
   const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
      Autoplay({ delay: 6000, stopOnInteraction: true }),
   ])
   const [selectedIndex, setSelectedIndex] = useState(0)

   useEffect(() => {
      function selectHandler() {
         const index = emblaApi?.selectedScrollSnap()
         setSelectedIndex(index || 0)
      }

      emblaApi?.on('select', selectHandler)

      return () => {
         emblaApi?.off('select', selectHandler)
      }
   }, [emblaApi])

   return (
      <div className="relative">
         <div
            className="overflow-hidden rounded-lg border border-border/80 bg-secondary"
            ref={emblaRef}
         >
            <div className="flex">
               {images.map((src, i) => (
                  <div
                     className="relative h-[420px] md:h-[520px] flex-[0_0_100%]"
                     key={i}
                  >
                     <Image
                        src={src}
                        fill
                        priority={i === 0}
                        sizes="(min-width: 1280px) 90vw, 100vw"
                        className="object-cover"
                        alt={`Atelier Kora object photograph ${i + 1}`}
                     />
                  </div>
               ))}
            </div>
         </div>
         {images.length > 1 && (
            <Dots itemsLength={images.length} selectedIndex={selectedIndex} />
         )}
      </div>
   )
}

const Dots = ({
   itemsLength,
   selectedIndex,
}: {
   itemsLength: number
   selectedIndex: number
}) => {
   return (
      <div className="flex gap-2 justify-center mt-3">
         {Array.from({ length: itemsLength }).map((_, index) => {
            const selected = index === selectedIndex
            return (
               <span
                  aria-hidden="true"
                  className={cn(
                     'h-1.5 rounded-full transition-all duration-300',
                     selected
                        ? 'w-6 bg-foreground'
                        : 'w-1.5 bg-foreground/25'
                  )}
                  key={index}
               />
            )
         })}
      </div>
   )
}

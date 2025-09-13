'use client'

import * as React from 'react'
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'

import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { PlaceHolderImages } from '@/lib/placeholder-images'

const slideshowContent = [
  {
    id: 'slide-1',
    title: 'The Water Cycle',
    type: 'Lecture',
  },
  {
    id: 'slide-2',
    title: 'Renewable Energy',
    type: 'Lecture',
  },
  {
    id: 'slide-3',
    title: 'Reduce Plastic Use',
    type: 'Daily Challenge',
  },
  {
    id: 'slide-4',
    title: 'Recycling 101',
    type: 'Quiz',
  },
  {
    id: 'slide-5',
    title: 'Protecting Biodiversity',
    type: 'Lecture',
  },
]

export default function LectureSlideshow() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  )

  const slides = slideshowContent.map(item => {
    const imageData = PlaceHolderImages.find(p => p.id === item.id)
    return { ...item, ...imageData }
  })

  return (
    <div className="w-full">
      <h2 className="text-xl font-headline mb-4">Learn &amp; Grow</h2>
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <Card className="overflow-hidden">
                <CardContent className="relative flex aspect-video items-center justify-center p-0">
                  {slide.imageUrl && (
                    <Image
                      src={slide.imageUrl}
                      alt={slide.description || slide.title}
                      fill
                      className="object-cover brightness-75"
                      data-ai-hint={slide.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 flex flex-col items-start justify-end p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">{slide.type}</span>
                    <h3 className="text-lg md:text-xl font-bold text-white">{slide.title}</h3>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
      </Carousel>
    </div>
  )
}

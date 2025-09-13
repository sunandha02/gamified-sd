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
import { Globe, BookOpen, Pencil } from 'lucide-react'

const slideshowContent = [
  {
    id: 'slide-1',
    title: 'The Water Cycle',
    type: 'Lecture',
    icon: Globe,
  },
  {
    id: 'slide-2',
    title: 'Renewable Energy',
    type: 'Lecture',
    icon: BookOpen,
  },
  {
    id: 'slide-3',
    title: 'Reduce Plastic Use',
    type: 'Daily Challenge',
    icon: Pencil,
  },
  {
    id: 'slide-4',
    title: 'Recycling 101',
    type: 'Quiz',
    icon: Globe,
  },
  {
    id: 'slide-5',
    title: 'Protecting Biodiversity',
    type: 'Lecture',
    icon: BookOpen,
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
    <section>
       <h2 className="text-2xl md:text-3xl font-bold font-headline mb-6 text-center">Game Highlights</h2>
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
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
                {slide.imageUrl && (
                  <Image
                    src={slide.imageUrl}
                    alt={slide.description || slide.title}
                    fill
                    className="object-cover brightness-75"
                    data-ai-hint={slide.imageHint}
                  />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 md:p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    {slide.icon && <slide.icon className="w-6 h-6 text-accent animate-pulse" />}
                    <span className="text-sm font-semibold uppercase tracking-wider text-accent animate-fade-in animate-slide-in-from-bottom [animation-delay:0.2s]">{slide.type}</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold text-white drop-shadow-lg animate-fade-in animate-slide-in-from-bottom [animation-delay:0.4s]">{slide.title}</h3>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
      </Carousel>
    </section>
  )
}

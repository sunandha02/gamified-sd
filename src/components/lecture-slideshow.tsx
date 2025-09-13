'use client'

import * as React from 'react'
import Autoplay from 'embla-carousel-autoplay'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Globe, BookOpen, Pencil, Wind, Mountain, Sun } from 'lucide-react'

const slideshowContent = [
  {
    id: 'quote-1',
    quote: '“Look deep into nature, and then you will understand everything better.” - Albert Einstein',
    icon: Globe,
  },
  {
    id: 'quote-2',
    quote: '“The Earth has music for those who listen.” - William Shakespeare',
    icon: Wind,
  },
  {
    id: 'quote-3',
    quote: '“The mountains are calling and I must go.” - John Muir',
    icon: Mountain,
  },
  {
    id: 'quote-4',
    quote: '“In every walk with nature, one receives far more than he seeks.” - John Muir',
    icon: BookOpen,
  },
  {
    id: 'quote-5',
    quote: '“Keep your face always toward the sunshine—and shadows will fall behind you.” - Walt Whitman',
    icon: Sun,
  },
]

export default function LectureSlideshow() {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  )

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
          {slideshowContent.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] rounded-lg overflow-hidden bg-primary/10">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 md:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    {slide.icon && <slide.icon className="w-8 h-8 text-accent animate-pulse" />}
                  </div>
                  <blockquote className="text-2xl md:text-4xl font-semibold text-white max-w-3xl mx-auto drop-shadow-lg animate-fade-in animate-slide-in-from-bottom [animation-delay:0.4s]">
                    {slide.quote}
                  </blockquote>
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

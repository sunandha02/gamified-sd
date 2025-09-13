'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const animationStyles = [
  'animate-fade-in',
  'animate-slide-in-from-bottom',
  'animate-slide-in-from-left',
  'animate-slide-in-from-right',
];

export default function SplashScreen() {
  const [animationClass, setAnimationClass] = useState('opacity-0');

  useEffect(() => {
    // Select a random animation on the client side to avoid hydration mismatch
    const randomIndex = Math.floor(Math.random() * animationStyles.length);
    setAnimationClass(animationStyles[randomIndex]);
  }, []);

  const splashImage = PlaceHolderImages.find(p => p.id === 'splash');

  return (
    <div className="relative w-full h-full bg-background">
      <div className={cn('relative w-full h-full', animationClass)}>
        {splashImage && (
          <Image
            src={splashImage.imageUrl}
            alt={splashImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={splashImage.imageHint}
          />
        )}
      </div>
    </div>
  );
}

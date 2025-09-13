'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function SplashScreen() {
  const splashImage = PlaceHolderImages.find(p => p.id === 'splash');

  return (
    <div className="relative flex items-center justify-center w-full h-full bg-background">
      <div className="animate-slide-in-from-bottom">
        {splashImage && (
          <Image
            src={splashImage.imageUrl}
            alt={splashImage.description}
            width={800}
            height={600}
            className="object-cover rounded-lg shadow-2xl"
            priority
            data-ai-hint={splashImage.imageHint}
          />
        )}
      </div>
    </div>
  );
}

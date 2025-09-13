import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useState } from 'react';

type KenBurnsImageProps = {
  imageUrl: string;
  alt: string;
  imageHint: string;
  animationClass: 'animate-kenburns-top-left' | 'animate-kenburns-bottom-right';
};

export default function KenBurnsImage({ imageUrl, alt, imageHint, animationClass }: KenBurnsImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg cursor-pointer" onClick={() => setIsZoomed(!isZoomed)}>
      <div className={cn(
        'relative h-full w-full transform transition-transform duration-500',
        isZoomed ? 'scale-90' : 'scale-100',
        animationClass
      )}>
        <Image
          src={imageUrl}
          alt={alt}
          fill
          className="object-cover"
          data-ai-hint={imageHint}
        />
      </div>
    </div>
  );
}

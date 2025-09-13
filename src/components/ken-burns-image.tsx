import Image from 'next/image';
import { cn } from '@/lib/utils';

type KenBurnsImageProps = {
  imageUrl: string;
  alt: string;
  imageHint: string;
  animationClass: 'animate-kenburns-top-left' | 'animate-kenburns-bottom-right';
};

export default function KenBurnsImage({ imageUrl, alt, imageHint, animationClass }: KenBurnsImageProps) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg">
      <div className={cn('relative h-full w-full', animationClass)}>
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

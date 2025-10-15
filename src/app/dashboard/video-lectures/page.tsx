
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Video } from 'lucide-react';
import { useLectureStore } from '@/hooks/use-lecture-store';
import { CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function VideoLecturesPage() {
  const { lectures } = useLectureStore();
  
  const lectureImages = lectures.map(lecture => {
    // Use a hash of the id to deterministically pick an image
    const imageId = `lecture-${lecture.id.charCodeAt(lecture.id.length - 1) % 6 + 1}`;
    const imageData = PlaceHolderImages.find(p => p.id === imageId);
    // Important: retain original lecture id by spreading lecture first
    return { ...imageData, ...lecture };
  });

  return (
    <div className="container mx-auto p-4 md:p-8">
      {lectures.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lectureImages.map((lecture, index) => (
            <Card key={lecture.id} className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden animate-slide-in-from-bottom" style={{animationDelay: `${index * 0.1}s`, animationFillMode: 'backwards'}}>
              <CardContent className="p-0">
                <div className="relative aspect-video">
                  {lecture.imageUrl && (
                      <Image
                        src={lecture.imageUrl}
                        alt={lecture.description || lecture.title}
                        fill
                        className="object-cover"
                        data-ai-hint={lecture.imageHint}
                      />
                  )}
                  <Badge variant="secondary" className="absolute top-2 right-2">{lecture.duration}</Badge>
                  <Badge className="absolute top-2 left-2 bg-yellow-400 text-black hover:bg-yellow-500">+{lecture.xp} XP</Badge>
                </div>
                <div className="p-4 space-y-3">
                  <h3 className="font-bold text-lg">{lecture.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Progress value={lecture.progress} className="h-2 w-full" />
                    <span>{lecture.progress}%</span>
                  </div>
                  <Button className="w-full">Watch</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg text-center p-8">
            <CardHeader>
                <Video className="w-12 h-12 mx-auto text-muted-foreground" />
                <CardTitle>No Video Lectures Available</CardTitle>
                <CardDescription>Your lecturer hasn't uploaded any videos yet. Please check back later.</CardDescription>
            </CardHeader>
        </Card>
      )}

      <div className="mt-8 text-center">
          <Button asChild variant="outline">
              <Link href="/dashboard">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
              </Link>
          </Button>
      </div>
    </div>
  );
}

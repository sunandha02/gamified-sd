
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const lectures = [
  {
    id: 'lecture-1',
    title: 'Introduction to Photosynthesis',
    duration: '12:45',
    xp: 50,
    progress: 100,
    status: 'Completed',
  },
  {
    id: 'lecture-2',
    title: 'The Amazing World of Fungi',
    duration: '15:20',
    xp: 75,
    progress: 40,
    status: 'In Progress',
  },
  {
    id: 'lecture-3',
    title: 'Ecosystems and Biomes',
    duration: '22:10',
    xp: 100,
    progress: 0,
    status: 'Not Started',
  },
  {
    id: 'lecture-4',
    title: 'The Science of Recycling',
    duration: '18:30',
    xp: 80,
    progress: 0,
    status: 'Not Started',
  },
  {
    id: 'lecture-5',
    title: 'Renewable Energy Explained',
    duration: '25:00',
    xp: 120,
    progress: 0,
    status: 'Not Started',
  },
    {
    id: 'lecture-6',
    title: 'Understanding Climate Change',
    duration: '30:15',
    xp: 150,
    progress: 0,
    status: 'Not Started',
  },
];

export default function VideoLecturesPage() {
  const lectureImages = lectures.map(lecture => {
    const imageData = PlaceHolderImages.find(p => p.id === lecture.id);
    return { ...lecture, ...imageData };
  });

  return (
    <div className="container mx-auto p-4 md:p-8">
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

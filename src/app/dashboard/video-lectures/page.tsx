
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Video, HelpCircle, Eye } from 'lucide-react';
import { useLectureStore, Lecture } from '@/hooks/use-lecture-store';
import { useUserStore } from '@/hooks/use-user-store';
import { DoubtModal } from '@/components/doubt-modal';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

export default function VideoLecturesPage() {
  const { lectures } = useLectureStore();
  const { role } = useUserStore();
  const [doubtingLectureId, setDoubtingLectureId] = useState<string | null>(null);

  const lectureImages = lectures.map(lecture => {
    const imageId = `lecture-${lecture.id.charCodeAt(lecture.id.length - 1) % 6 + 1}`;
    const imageData = PlaceHolderImages.find(p => p.id === imageId);
    return { ...imageData, ...lecture };
  });

  const doubtingLecture = lectures.find(l => l.id === doubtingLectureId);

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name[0]?.toUpperCase() || 'S';
  }

  if (role === 'lecturer') {
    const lecturesWithDoubts = lectures.filter(l => l.doubts.length > 0);
    return (
      <div className="container mx-auto p-4 md:p-8">
        <Card className="mb-8 bg-white/30 backdrop-blur-lg border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle>Student Doubts</CardTitle>
            <CardDescription>Review questions submitted by students on your video lectures.</CardDescription>
          </CardHeader>
        </Card>
        {lecturesWithDoubts.length > 0 ? (
           <Accordion type="multiple" className="w-full space-y-4">
            {lecturesWithDoubts.map(lecture => (
              <AccordionItem key={lecture.id} value={lecture.id} className="bg-white/30 backdrop-blur-lg border-white/20 rounded-lg shadow-md">
                <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline text-left">
                  <div className='flex justify-between w-full pr-4'>
                    <span>{lecture.title}</span>
                    <Badge>{lecture.doubts.length} doubt(s)</Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0 text-muted-foreground">
                  <div className="space-y-4">
                    {lecture.doubts.map(doubt => (
                      <div key={doubt.id} className="p-4 rounded-md bg-background/50 flex gap-4">
                        <Avatar>
                          <AvatarFallback>{getInitials(doubt.studentName)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold text-foreground">{doubt.studentName} asked:</p>
                          <p className='text-foreground'>{doubt.question}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatDistanceToNow(doubt.createdAt, { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
           </Accordion>
        ) : (
          <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg text-center p-8">
            <CardHeader>
                <HelpCircle className="w-12 h-12 mx-auto text-muted-foreground" />
                <CardTitle>No Doubts Yet</CardTitle>
                <CardDescription>Students haven't asked any questions on your lectures.</CardDescription>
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
    )
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      {doubtingLecture && (
        <DoubtModal 
            lectureId={doubtingLecture.id} 
            lectureTitle={doubtingLecture.title} 
            onClose={() => setDoubtingLectureId(null)} 
        />
      )}
      {lectures.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lectureImages.map((lecture, index) => (
            <Card key={lecture.id} className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden animate-slide-in-from-bottom flex flex-col" style={{animationDelay: `${index * 0.1}s`, animationFillMode: 'backwards'}}>
              <CardContent className="p-0 flex-grow flex flex-col">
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
                <div className="p-4 space-y-3 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{lecture.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Progress value={lecture.progress} className="h-2 w-full" />
                      <span>{lecture.progress}%</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="w-full"><Eye className="mr-2 h-4 w-4" />Watch</Button>
                    <Button variant="outline" className="w-full" onClick={() => setDoubtingLectureId(lecture.id)}>
                        <HelpCircle className="mr-2 h-4 w-4" />Doubt
                    </Button>
                  </div>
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

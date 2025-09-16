
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const quizzes = [
  {
    id: 'renewable-energy',
    title: 'Renewable Energy Basics',
    description: 'Test your knowledge of solar, wind, and hydro power.',
    questions: 15,
    xp: 50,
    progress: 100,
    status: 'Completed',
  },
  {
    id: 'ocean-conservation',
    title: 'Ocean Conservation',
    description: 'Dive deep into marine life and ocean preservation facts.',
    questions: 20,
    xp: 75,
    progress: 50,
    status: 'In Progress',
  },
  {
    id: 'forest-ecosystems',
    title: 'Forest Ecosystems',
    description: 'Explore the secrets of forests and their inhabitants.',
    questions: 25,
    xp: 100,
    progress: 0,
    status: 'Not Started',
  },
  {
    id: 'climate-change',
    title: 'Climate Change Facts',
    description: 'Challenge your understanding of global warming and its impact.',
    questions: 30,
    xp: 150,
    progress: 0,
    status: 'Not Started',
  },
];

export default function QuizzesPage() {
  const quizImages = quizzes.map(quiz => {
    const imageData = PlaceHolderImages.find(p => p.id === quiz.id);
    return { ...quiz, ...imageData };
  });

  const getButtonText = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'Review';
      case 'In Progress':
        return 'Resume';
      default:
        return 'Start Quiz';
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quizImages.map((quiz, index) => (
          <Card key={quiz.id} className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col animate-slide-in-from-bottom" style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'backwards' }}>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{quiz.title}</CardTitle>
                        <CardDescription className="mt-1">{quiz.description}</CardDescription>
                    </div>
                    <Badge className="bg-yellow-400 text-black hover:bg-yellow-500 whitespace-nowrap">+{quiz.xp} XP</Badge>
                </div>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileQuestion className="w-4 h-4" />
                  <span>{quiz.questions} Questions</span>
                </div>
                <div>
                    <div className="flex justify-between items-center mb-1 text-sm text-muted-foreground">
                        <span>{quiz.status}</span>
                        <span>{quiz.progress}%</span>
                    </div>
                    <Progress value={quiz.progress} className="h-2 w-full" />
                </div>
              </div>
               <Button asChild className="w-full mt-4">
                <Link href={`/dashboard/quizzes/${quiz.id}`}>
                  {getButtonText(quiz.status)}
                </Link>
              </Button>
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

import DashboardHeader from '@/components/dashboard-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Gamepad2, Video, Puzzle } from 'lucide-react';
import Link from 'next/link';
import DashboardTypingAnimation from '@/components/dashboard-typing-animation';

const featureCards = [
  {
    title: 'Video Lectures',
    description: 'Watch engaging video lessons from top educators.',
    icon: Video,
    href: '#',
  },
  {
    title: 'Games',
    description: 'Learn through interactive and fun games.',
    icon: Gamepad2,
    href: '#',
  },
  {
    title: 'Quizzes',
    description: 'Test your knowledge and earn points.',
    icon: Puzzle,
    href: '#',
  },
  {
    title: 'Library',
    description: 'Access a wealth of resources and materials.',
    icon: BookOpen,
    href: '#',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen text-foreground font-poppins">
      <DashboardHeader />
      <div className="flex-grow p-4 md:p-8 animate-fade-in">
        <div className="container mx-auto">
          <Card className="w-full bg-white/30 backdrop-blur-lg border-white/20 mb-8 shadow-lg">
            <CardHeader>
              <DashboardTypingAnimation />
              <CardDescription className="text-muted-foreground animate-fade-in [animation-delay:2s] [animation-fill-mode:backwards]">
                This is your central hub for learning and adventure. Track your progress, access new content, and embark on your next challenge.
              </CardDescription>
            </CardHeader>
          </Card>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {featureCards.map((feature, index) => (
              <div key={feature.title} className="animate-slide-in-from-bottom" style={{animationDelay: `${2 + index * 0.2}s`, animationFillMode: 'backwards'}}>
                <Card className="bg-white/30 backdrop-blur-lg border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                    <div>
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription className="text-muted-foreground">{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full">
                      <Link href={feature.href}>Explore</Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

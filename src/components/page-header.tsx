
'use client';

import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bell } from 'lucide-react';
import DashboardHeader from './dashboard-header';
import Link from 'next/link';

export default function PageHeader() {
  const pathname = usePathname();

  // Only show the main dashboard header on the /dashboard route
  if (pathname === '/dashboard') {
    return <DashboardHeader />;
  }

  const getTitle = () => {
    if (pathname.startsWith('/dashboard/quizzes/')) {
        return 'Quiz Time';
    }
    if (pathname.startsWith('/materials')) {
        return 'Educational Materials';
    }
    const titles: { [key: string]: string } = {
        '/dashboard/video-lectures': 'Video Lectures',
        '/dashboard/quizzes': 'Quizzes',
    };
    return titles[pathname] || 'Dashboard';
  }

  const title = getTitle();

  return (
    <header className="sticky top-0 z-40 bg-card border-b">
      <div className="container mx-auto flex items-center justify-between p-2 h-16">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft />
              <span className="sr-only">Back to Dashboard</span>
            </Link>
          </Button>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-6 w-6" />
            <span className="sr-only">Notifications</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

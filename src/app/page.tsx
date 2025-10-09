'use client';
import { useState, useEffect } from 'react';
import SplashScreen from '@/components/splash-screen';
import MainContent from '@/components/main-content';
import { cn } from '@/lib/utils';
import AppHeader from '@/components/app-header';
import { useSidebar } from '@/hooks/use-sidebar';
import Sidebar from '@/components/sidebar';
import AnimatedBackground from '@/components/animated-background';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const { setSidebarOpen } = useSidebar();
  const router = useRouter();
  const userState = useUser();
  const user = userState?.user;
  const userLoading = userState?.loading;


  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      if (!userLoading && user) {
        // If user is logged in, you might want to redirect them
        // router.push('/dashboard');
      } else if (!userLoading) {
         setSidebarOpen(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [setSidebarOpen, router, user, userLoading]);

  return (
    <div>
      <AnimatedBackground />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <AppHeader />
          <main className="relative z-10">
            <MainContent />
            <div
              className={cn(
                "fixed inset-0 z-[100] transition-opacity duration-1000",
                loading ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              <SplashScreen />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

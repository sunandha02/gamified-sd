'use client';
import { useState, useEffect } from 'react';
import SplashScreen from '@/components/splash-screen';
import MainContent from '@/components/main-content';
import { cn } from '@/lib/utils';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // This effect should only run on the client.
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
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
  );
}

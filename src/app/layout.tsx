import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import AnimatedBackground from '@/components/animated-background';
import AppHeader from '@/components/app-header';
import Sidebar from '@/components/sidebar';

export const metadata: Metadata = {
  title: 'GameX Landing',
  description: 'Welcome to the GameX environmental project.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AnimatedBackground />
        <div className="flex">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <AppHeader />
            <main className="relative z-10">
              {children}
              <Toaster />
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}

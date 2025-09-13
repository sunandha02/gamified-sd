'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LoginForm from '@/components/login-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';

export default function LoginPage() {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleLoginSuccess = () => {
    setShowConfetti(true);
  };
  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden">
       {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(150)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-yellow-400 w-2 h-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `fall ${Math.random() * 2 + 3}s linear ${Math.random() * 5}s infinite`,
                animationFillMode: 'forwards',
                opacity: Math.random(),
              }}
            />
          ))}
        </div>
      )}
      <Card className="w-full max-w-md shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-white">GameX Access</CardTitle>
          <CardDescription className='text-gray-200'>Join the adventure!</CardDescription>
        </CardHeader>
        <CardContent>
            <LoginForm onLoginSuccess={handleLoginSuccess}/>
        </CardContent>
      </Card>
      <style jsx>{`
        @keyframes fall {
          from {
            transform: translateY(-10vh) rotate(0deg);
          }
          to {
            transform: translateY(110vh) rotate(720deg);
          }
        }
      `}</style>
    </div>
  );
}

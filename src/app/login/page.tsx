'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function LoginPage() {

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden">
      <Card className="w-full max-w-md shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-white">GameX Access</CardTitle>
          <CardDescription className='text-gray-200'>Join the adventure!</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col space-y-4">
              <Button asChild size="lg">
                <Link href="/">
                    Login <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/">
                    Register
                </Link>
              </Button>
               <Button asChild size="lg" variant="outline">
                <Link href="/">
                    Sign Up
                </Link>
              </Button>
               <Button asChild variant="ghost" className="mt-4 text-white">
                <Link href="/">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

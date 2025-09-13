'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, UserPlus } from 'lucide-react';

export default function SignupPage() {

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden">
      <Card className="w-full max-w-md shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-foreground">Create an Account</CardTitle>
          <CardDescription className='text-muted-foreground'>Join our community and start your journey.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col space-y-4">
              <Button size="lg">
                  <UserPlus className="mr-2 h-5 w-5" /> Sign up with Email
              </Button>
              <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-muted-foreground/50" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-2 text-muted-foreground">Or</span>
                  </div>
              </div>
               <Button size="lg" variant="secondary">
                Sign up with Google
              </Button>
              <Button asChild variant="ghost" className="mt-4 text-foreground">
                <Link href="/login">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Login
                </Link>
              </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}

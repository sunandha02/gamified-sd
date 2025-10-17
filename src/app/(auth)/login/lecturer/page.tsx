
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import NatureScene from '@/components/nature-scene';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useUserStore } from '@/hooks/use-user-store';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, GoogleAuthProvider, FacebookAuthProvider, signInWithPopup } from 'firebase/auth';

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 48 48" {...props}>
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z" />
    <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A8.003 8.003 0 0 1 24 36c-5.223 0-9.64-3.657-11.303-8H6.306C9.656 35.663 16.318 40 24 40z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.012 35.245 44 30.027 44 24c0-1.341-.138-2.65-.389-3.917z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.01C18.343 21.128 22 16.991 22 12z" />
    </svg>
);


export default function LecturerLoginPage() {
    const router = useRouter();
    const auth = useAuth();
    const { toast } = useToast();
    const { setRole } = useUserStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSocialLoading, setIsSocialLoading] = useState<null | 'google' | 'facebook'>(null);


    const handleEmailLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            toast({ title: 'Login Failed', description: 'Please enter both email and password.', variant: 'destructive' });
            return;
        }
        setIsLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setRole('lecturer');
            toast({ title: 'Login Successful', description: "Welcome back!" });
            router.push('/dashboard');
        } catch (error: any) {
            toast({
                title: 'Login Failed',
                description: error.message || 'An unexpected error occurred.',
                variant: 'destructive',
            });
        }
        setIsLoading(false);
    }
    
    const handleSocialLogin = async (provider: 'google' | 'facebook') => {
        setIsSocialLoading(provider);
        const authProvider = provider === 'google' ? new GoogleAuthProvider() : new FacebookAuthProvider();
        try {
            await signInWithPopup(auth, authProvider);
            setRole('lecturer');
            toast({ title: 'Login Successful', description: `Welcome!` });
            router.push('/dashboard');
        } catch (error: any) {
            toast({
                title: 'Login Failed',
                description: error.message || `Could not sign in with ${provider}.`,
                variant: 'destructive',
            });
        }
        setIsSocialLoading(null);
    }

    return (
        <div className="relative min-h-screen w-full bg-gradient-to-br from-sky-100 to-blue-200 flex items-center justify-center p-4 overflow-hidden">
            <div className="absolute inset-0 -z-10">
                <NatureScene />
            </div>

            <div className="grid md:grid-cols-2 gap-0 max-w-4xl w-full mx-auto rounded-xl shadow-2xl overflow-hidden border border-white/20">
                <div className="hidden md:block relative h-full">
                    <NatureScene isAnimated={true} />
                    <div className="absolute inset-0 bg-black/20"></div>
                </div>

                <Card className="w-full h-full bg-white/30 backdrop-blur-lg rounded-none md:rounded-r-xl border-none">
                    <CardHeader className="text-center pt-4">
                        <CardTitle className="text-3xl font-bold text-foreground">Lecturer Login</CardTitle>
                        <CardDescription className="text-muted-foreground">Welcome! Manage your courses and students.</CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 pb-4">
                        <form className="space-y-2" onSubmit={handleEmailLogin}>
                            <div className="space-y-1">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="lecturer@example.com" className="bg-white/80" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" placeholder="••••••••" className="bg-white/80" value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>
                             <div className="text-right text-sm">
                                <Link href="/forgot-password" passHref>
                                    <span className="font-semibold text-primary hover:underline cursor-pointer">
                                        Forgot Password?
                                    </span>
                                </Link>
                            </div>
                            <Button type="submit" className="w-full !mt-3" size="lg" disabled={isLoading}>
                                {isLoading ? <Loader2 className="animate-spin" /> : 'Login with Email'}
                            </Button>
                        </form>

                        <div className="text-center mt-2">
                          <p className="text-sm text-muted-foreground">
                            Don't have an account?{' '}
                            <Link href="/signup" className="font-semibold text-primary hover:underline">
                              Sign Up
                            </Link>
                          </p>
                        </div>

                         <div className="relative my-2">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-muted-foreground/50" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <Button variant="outline" className="bg-white/80" onClick={() => handleSocialLogin('google')} disabled={isSocialLoading !== null}>
                                {isSocialLoading === 'google' ? <Loader2 className="animate-spin mr-2" /> : <GoogleIcon className="mr-2" />} Google
                            </Button>
                            <Button variant="outline" className="bg-white/80" onClick={() => handleSocialLogin('facebook')} disabled={isSocialLoading !== null}>
                                {isSocialLoading === 'facebook' ? <Loader2 className="animate-spin mr-2" /> : <FacebookIcon className="mr-2 text-blue-600" />} Facebook
                            </Button>
                        </div>
                        
                        <div className="mt-2 text-center">
                            <Button asChild variant="link" className="text-muted-foreground">
                                <Link href="/login">
                                    <ArrowLeft className="mr-2 h-4 w-4" />
                                    Back to role selection
                                </Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

    
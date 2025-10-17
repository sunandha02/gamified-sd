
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
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function LecturerLoginPage() {
    const router = useRouter();
    const auth = useAuth();
    const { toast } = useToast();
    const { setRole } = useUserStore();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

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
                    <CardHeader className="text-center pt-8">
                        <CardTitle className="text-3xl font-bold text-foreground">Lecturer Login</CardTitle>
                        <CardDescription className="text-muted-foreground">Welcome! Manage your courses and students.</CardDescription>
                    </CardHeader>
                    <CardContent className="px-8 pb-8">
                        <form className="space-y-4" onSubmit={handleEmailLogin}>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="lecturer@example.com" className="bg-white/80" value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="space-y-2">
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
                            <Button type="submit" className="w-full !mt-6" size="lg" disabled={isLoading}>
                                {isLoading ? <Loader2 className="animate-spin" /> : 'Login with Email'}
                            </Button>
                        </form>

                        <div className="text-center mt-4">
                          <p className="text-sm text-muted-foreground">
                            Don't have an account?{' '}
                            <Link href="/signup" className="font-semibold text-primary hover:underline">
                              Sign Up
                            </Link>
                          </p>
                        </div>
                        
                        <div className="mt-4 text-center">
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

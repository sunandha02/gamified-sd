
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useSignupStore } from '@/hooks/use-signup-store';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const stepThreeSchema = z.object({
  email: z.string().email("Invalid email address"),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

type StepThreeForm = z.infer<typeof stepThreeSchema>;

export default function SignupStepThreePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const { toast } = useToast();
  const router = useRouter();
  const { formData, setData, reset } = useSignupStore();

  const form = useForm<StepThreeForm>({
    resolver: zodResolver(stepThreeSchema),
    defaultValues: { email: formData.email, otp: '' },
  });

  const generateAndSendOtp = async (email: string) => {
    if (!email) {
      form.setError('email', { type: 'manual', message: 'Please enter your email first.' });
      return;
    }
    
    setIsLoading(true);
    // Simulate OTP generation and sending
    await new Promise(resolve => setTimeout(resolve, 1000));
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setData({ email, otp });
    setIsLoading(false);
    toast({
      title: 'OTP Sent!',
      description: `We've "sent" an OTP to ${email}.`,
    });
  };

  useEffect(() => {
    // If the user somehow lands here without basic info, redirect them back to step 1
    if (!formData.firstName) {
      router.replace('/signup');
    }
  }, [formData, router]);

  const onSubmit = (data: StepThreeForm) => {
    if (data.otp !== generatedOtp) {
      form.setError('otp', { type: 'manual', message: 'Invalid OTP. Please try again.' });
      return;
    }

    setIsLoading(true);
    // Simulate final account creation
    setTimeout(() => {
      console.log("Final Signup Data:", { ...formData, ...data });
      toast({ title: 'You have successfully signed up!', description: "Redirecting you to login..." });
      reset(); // Clear the signup form data
      router.push('/login');
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden">
      <Card className="w-full max-w-md shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-foreground">Final Step (3/3)</CardTitle>
          <CardDescription className='text-muted-foreground'>
            Verify your email to complete signup.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Email</FormLabel>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input type="email" placeholder="john.doe@example.com" {...field} className="bg-white/80 text-black" />
                      </FormControl>
                      <Button
                        type="button"
                        onClick={() => generateAndSendOtp(field.value)}
                        disabled={isLoading || !field.value}
                      >
                        {isLoading && generatedOtp === '' ? <Loader2 className="animate-spin" /> : 'Get OTP'}
                      </Button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {generatedOtp && (
                <Alert>
                  <AlertTitle>OTP Sent!</AlertTitle>
                  <AlertDescription>
                    For demonstration purposes, your OTP is: <strong className="text-foreground">{generatedOtp}</strong>
                  </AlertDescription>
                </Alert>
              )}

              <FormField
                control={form.control}
                name="otp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Enter OTP</FormLabel>
                    <FormControl>
                      <Input placeholder="_ _ _ _ _ _" {...field} className="bg-white/80 text-black tracking-[1em] text-center" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-4">
                 <Button type="button" variant="outline" onClick={() => router.back()} className="w-full">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button type="submit" className="w-full" disabled={isLoading || !generatedOtp}>
                  {isLoading ? <Loader2 className="animate-spin" /> : 'Complete Signup'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

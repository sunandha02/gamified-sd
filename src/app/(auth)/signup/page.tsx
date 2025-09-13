'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Link from 'next/link';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { submitUserDetails, verifyOtp, submitAddress } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const userDetailsSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

const addressSchema = z.object({
  address: z.string().min(10, "Address is too short"),
  phone: z.string().min(10, "Invalid phone number format"),
});

type UserDetailsForm = z.infer<typeof userDetailsSchema>;
type OtpForm = z.infer<typeof otpSchema>;
type AddressForm = z.infer<typeof addressSchema>;

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<UserDetailsForm & OtpForm & AddressForm>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  const userDetailsForm = useForm<UserDetailsForm>({
    resolver: zodResolver(userDetailsSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '' },
  });

  const otpForm = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: '' },
  });

  const addressForm = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: { address: '', phone: '' },
  });

  const onStep1Submit = async (data: UserDetailsForm) => {
    setIsLoading(true);
    setFormData(data);
    const result = await submitUserDetails(data);
    setIsLoading(false);
    if (result.success) {
      toast({ title: 'Success', description: result.message });
      if (result.otp) {
        setDevOtp(result.otp);
      }
      setStep(2);
    } else {
      toast({ title: 'Error', description: result.message, variant: 'destructive' });
    }
  };

  const onStep2Submit = async (data: OtpForm) => {
    setIsLoading(true);
    const result = await verifyOtp({ email: formData.email!, otp: data.otp });
    setIsLoading(false);
    if (result.success) {
      toast({ title: 'Success', description: result.message });
      setStep(3);
    } else {
      toast({ title: 'Error', description: result.message, variant: 'destructive' });
    }
  };

  const onStep3Submit = async (data: AddressForm) => {
    setIsLoading(true);
    const finalData = { ...formData, ...data };
    const result = await submitAddress({ email: finalData.email!, address: data.address, phone: data.phone });
    setIsLoading(false);
    if (result.success) {
      toast({ title: 'Registration Complete!', description: 'You can now log in.' });
      router.push('/login');
    } else {
      toast({ title: 'Error', description: result.message, variant: 'destructive' });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 relative overflow-hidden">
      <Card className="w-full max-w-md shadow-2xl bg-white/10 backdrop-blur-lg border-white/20 text-white">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline text-foreground">Create an Account</CardTitle>
          <CardDescription className='text-muted-foreground'>
            {step === 1 && 'Step 1 of 3: Enter your details'}
            {step === 2 && 'Step 2 of 3: Verify your email'}
            {step === 3 && 'Step 3 of 3: Complete your profile'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <FormProvider {...userDetailsForm}>
              <Form {...userDetailsForm}>
                <form onSubmit={userDetailsForm.handleSubmit(onStep1Submit)} className="space-y-4">
                  <FormField control={userDetailsForm.control} name="firstName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">First Name</FormLabel>
                      <FormControl><Input placeholder="John" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={userDetailsForm.control} name="lastName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Last Name</FormLabel>
                      <FormControl><Input placeholder="Doe" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={userDetailsForm.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Email</FormLabel>
                      <FormControl><Input type="email" placeholder="john.doe@example.com" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={userDetailsForm.control} name="password" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Password</FormLabel>
                      <FormControl><Input type="password" placeholder="••••••••" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Send OTP'}
                  </Button>
                </form>
              </Form>
            </FormProvider>
          )}

          {step === 2 && (
             <FormProvider {...otpForm}>
              <Form {...otpForm}>
                <form onSubmit={otpForm.handleSubmit(onStep2Submit)} className="space-y-4">
                  <p className="text-sm text-center text-muted-foreground">An OTP has been sent to {formData.email}.</p>
                  {devOtp && (
                    <Alert>
                      <Terminal className="h-4 w-4" />
                      <AlertTitle>DEV MODE</AlertTitle>
                      <AlertDescription>
                        Your OTP is: <span className="font-bold">{devOtp}</span>
                      </AlertDescription>
                    </Alert>
                  )}
                  <FormField control={otpForm.control} name="otp" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">One-Time Password (OTP)</FormLabel>
                      <FormControl><Input placeholder="123456" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Verify OTP'}
                  </Button>
                </form>
              </Form>
            </FormProvider>
          )}

          {step === 3 && (
            <FormProvider {...addressForm}>
              <Form {...addressForm}>
                <form onSubmit={addressForm.handleSubmit(onStep3Submit)} className="space-y-4">
                  <FormField control={addressForm.control} name="address" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Address</FormLabel>
                      <FormControl><Input placeholder="123 Main St, Anytown USA" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={addressForm.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Phone Number</FormLabel>
                      <FormControl><Input placeholder="(123) 456-7890" {...field} className="bg-white/80 text-black" /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : 'Complete Registration'}
                  </Button>
                </form>
              </Form>
            </FormProvider>
          )}

          <div className="mt-4 text-center">
            <Button asChild variant="ghost" className="text-foreground">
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

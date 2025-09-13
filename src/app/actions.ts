'use server';

import { generateGamifiedIcon } from '@/ai/flows/generate-gamified-icon';
import { z } from 'zod';

const GamifiedIconSchema = z.object({
  theme: z.string(),
  gameElement: z.string(),
});

export async function getGamifiedIcon(input: z.infer<typeof GamifiedIconSchema>) {
  try {
    const result = await generateGamifiedIcon(input);
    return result.iconDataUri;
  } catch (error) {
    console.error('Error generating gamified icon:', error);
    // In case of an error, we can return a fallback SVG icon.
    // This is a simple green leaf SVG.
    return 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM3N0RENzciIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1sZWFmIj48cGF0aCBkPSJNMjAgMTBXMTAuNSAzIDIxIDRjMCA0LjUtNiAxMC02IDEwWiIvPjxwYXRoIGQ9Ik00IDIwcy0xLTggNi0xMCA2IDEwLTQgMTBaIi8+PC9zdmc+';
  }
}

const otpStore: { [key: string]: string } = {};

// Step 1: User Details
const UserDetailsSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export async function submitUserDetails(data: z.infer<typeof UserDetailsSchema>): Promise<{ success: boolean, message: string, otp?: string }> {
  // In a real app, you would save user details to a DB and send an email with OTP
  console.log("User details submitted:", data);
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[data.email] = otp;
  console.log(`OTP for ${data.email}: ${otp}`); // Simulate sending OTP
  // For development, we return the OTP to be displayed on the UI
  return { success: true, message: "OTP sent to your email.", otp };
}

// Step 2: OTP Verification
const OtpSchema = z.object({
  email: z.string().email(),
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export async function verifyOtp(data: z.infer<typeof OtpSchema>) {
  console.log("Verifying OTP for:", data.email);
  if (otpStore[data.email] === data.otp) {
    delete otpStore[data.email]; // OTP is used, so remove it
    return { success: true, message: "OTP verified successfully." };
  }
  return { success: false, message: "Invalid OTP." };
}

// Step 3: Address and Phone
const AddressSchema = z.object({
  email: z.string().email(),
  address: z.string().min(10, "Address is too short"),
  phone: z.string().min(10, "Invalid phone number"),
});

export async function submitAddress(data: z.infer<typeof AddressSchema>) {
  // In a real app, you would add this info to the user's profile in the DB
  console.log("Address and phone submitted:", data);
  return { success: true, message: "Registration complete!" };
}

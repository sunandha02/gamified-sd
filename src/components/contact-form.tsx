
"use client";

import { Button } from "@/components/ui/button";
import { Mail, Phone, Instagram, Info } from "lucide-react";
import Link from "next/link";

export default function ContactForm() {
  return (
    <section id="contact" className="py-12 bg-card/50 backdrop-blur-lg border border-white/20 rounded-lg shadow-2xl">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Contact Us</h2>
        <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground mb-6">
                Have questions or want to get in touch? Reach out to us through any of the channels below. We'd love to hear from you!
            </p>
            <div className="space-y-4">
                 <div className="flex items-center justify-center gap-3">
                    <Mail className="w-6 h-6 text-primary"/>
                    <span className="text-lg text-foreground">contact@gamex.com</span>
                </div>
                 <div className="flex items-center justify-center gap-3">
                    <Phone className="w-6 h-6 text-primary"/>
                    <span className="text-lg text-foreground">+1 (800) 555-0199</span>
                </div>
                 <div className="flex items-center justify-center gap-3">
                    <Info className="w-6 h-6 text-primary"/>
                    <span className="text-lg text-foreground">Assessor Number: 123-456-789</span>
                </div>
            </div>

          <div className="mt-12 text-center">
            <p className="mb-4 text-muted-foreground">Follow us on social media:</p>
            <div className="flex justify-center gap-6">
              <Button asChild variant="outline">
                <Link href="https://instagram.com/gamex" target="_blank" rel="noopener noreferrer">
                    <Instagram size={20} />
                    <span className="ml-2">Instagram</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GamifiedIcon } from '@/components/gamified-icon';
import { ArrowRight } from 'lucide-react';

export default function AppHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-white/10 backdrop-blur-lg border-b border-white/20">
      <Link href="/" className="flex items-center gap-2">
        <GamifiedIcon />
        <span className="font-bold text-lg text-white">GameX</span>
      </Link>
      <div className="flex items-center gap-4">
        <Button asChild size="sm">
          <Link href="/login">
            Login <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild size="sm" variant="secondary">
          <Link href="/login">
            Register
          </Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href="/login">
            Sign Up
          </Link>
        </Button>
      </div>
    </header>
  );
}

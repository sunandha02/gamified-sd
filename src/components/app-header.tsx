'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GamifiedIcon } from '@/components/gamified-icon';
import { ArrowRight, Menu, UserPlus } from 'lucide-react';
import { useSidebar } from '@/hooks/use-sidebar';
import { useUser } from '@/firebase';

export default function AppHeader() {
  const { toggleSidebar } = useSidebar();
  const userState = useUser();
  const user = userState?.user;


  return (
    <header className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-card border-b">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={toggleSidebar} className="md:hidden">
            <Menu />
        </Button>
        <Link href="/" className="flex items-center gap-2">
          <GamifiedIcon />
          <span className="font-bold text-lg text-primary">GameX</span>
        </Link>
      </div>
      {!user && (
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="secondary">
            <Link href="/signup">
              Sign Up <UserPlus className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/login">
              Login <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      )}
    </header>
  );
}

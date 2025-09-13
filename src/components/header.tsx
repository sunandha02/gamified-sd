import { GamifiedIcon } from './gamified-icon';
import { Button } from './ui/button';
import Link from 'next/link';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function Header() {
  return (
    <header className="p-4 md:p-6 border-b border-black/10 bg-background z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="md:hidden" />
          <GamifiedIcon />
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground drop-shadow-sm" style={{color: 'hsl(var(--primary))'}}>
            GameX
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild size="sm">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="secondary" size="sm">
            <Link href="/login">Register</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

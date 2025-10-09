'use client';

import { useSidebar } from '@/hooks/use-sidebar';
import { cn } from '@/lib/utils';
import { Home, LayoutDashboard, Trophy, Users, MessageSquare, HelpCircle, Mail, Menu, X, LogIn, UserPlus, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { GamifiedIcon } from './gamified-icon';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth, useUser } from '@/firebase';

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const pathname = usePathname();
  const userState = useUser();
  const user = userState?.user;
  const auth = useAuth();
  const router = useRouter();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };
  
  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      if (window.innerWidth < 768) {
        toggleSidebar();
      }
      router.push('/');
    }
  };

  const menuItems = [
    { href: '/', label: 'Home', icon: Home, public: true },
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, public: false },
    { href: '#', label: 'Leaderboard', icon: Trophy, public: false },
    { href: '#', label: 'Connections', icon: Users, public: false },
    { href: '#', label: 'Reviews', icon: MessageSquare, public: true },
    { href: '#', label: 'Help', icon: HelpCircle, public: true },
    { href: '#', label: 'Contact Us', icon: Mail, public: true },
  ];

  const visibleItems = menuItems.filter(item => item.public || !!user);

  return (
    <>
      <aside
        className={cn(
          'fixed md:relative z-50 h-full bg-card text-card-foreground border-r transition-transform duration-300 ease-in-out flex flex-col',
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
          isSidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className={cn('flex items-center gap-2 transition-opacity', !isSidebarOpen && 'opacity-0')}>
            <GamifiedIcon />
            <span className="font-bold text-lg">GameX</span>
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            {isSidebarOpen ? <X /> : <Menu />}
          </Button>
        </div>
        <nav className="flex flex-col p-4 space-y-2 flex-grow">
          {visibleItems.map((item) => (
             <Button
                key={item.label}
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                onClick={!isSidebarOpen && isSidebarOpen ? toggleSidebar : undefined}
                asChild
              >
              <Link href={item.href} onClick={handleLinkClick}>
                <item.icon className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>{item.label}</span>
              </Link>
            </Button>
          ))}
        </nav>

        <div className="p-4 border-t">
          { user ? (
             <Button
                variant={'ghost'}
                className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                onClick={handleLogout}
              >
                <LogOut className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>Logout</span>
            </Button>
          ) : (
            <div className="space-y-2">
              <Button
                  variant={'ghost'}
                  className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                  onClick={!isSidebarOpen ? toggleSidebar : undefined}
                  asChild
                >
                <Link href="/login" onClick={handleLinkClick}>
                  <LogIn className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                  <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>Login</span>
                </Link>
              </Button>
              <Button
                  variant={'ghost'}
                  className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                  onClick={!isSidebarOpen ? toggleSidebar : undefined}
                  asChild
                >
                <Link href="/signup" onClick={handleLinkClick}>
                  <UserPlus className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                  <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>Sign Up</span>
                </Link>
              </Button>
            </div>
          )}
        </div>
      </aside>
      {isSidebarOpen && <div onClick={toggleSidebar} className="fixed inset-0 bg-black/50 z-40 md:hidden" />}
    </>
  );
}

'use client';

import { useSidebar } from '@/hooks/use-sidebar';
import { cn } from '@/lib/utils';
import { Users, Trophy, MessageSquare, HelpCircle, Mail, Menu, X, Home } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { GamifiedIcon } from './gamified-icon';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const pathname = usePathname();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };
  
  const menuItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '#', label: 'Connections', icon: Users },
    { href: '#', label: 'Leaderboard', icon: Trophy },
    { href: '#', label: 'Reviews', icon: MessageSquare },
    { href: '#', label: 'Comments', icon: MessageSquare },
    { href: '#', label: 'Help', icon: HelpCircle },
    { href: '#', label: 'Contact Us', icon: Mail },
  ];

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
          {menuItems.map((item) => (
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
      </aside>
      {isSidebarOpen && <div onClick={toggleSidebar} className="fixed inset-0 bg-black/50 z-40 md:hidden" />}
    </>
  );
}

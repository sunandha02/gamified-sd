'use client';

import { useSidebar } from '@/hooks/use-sidebar';
import { cn } from '@/lib/utils';
import { Home, LogIn, FileQuestion, GraduationCap, HelpCircle, Mail, Menu, X, User, Shield } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';
import { GamifiedIcon } from './gamified-icon';
import { usePathname } from 'next/navigation';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '#', label: 'Quizzes', icon: FileQuestion },
  { href: '#', label: 'Lectures', icon: GraduationCap },
  { href: '#', label: 'Help', icon: HelpCircle },
  { href: '#', label: 'Contact Us', icon: Mail },
];

const loginItems = [
    { href: '/login/student', label: 'Student', icon: GraduationCap },
    { href: '/login/parent', label: 'Parent', icon: User },
    { href: '/login/admin', label: 'Admin', icon: Shield },
]

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useSidebar();
  const pathname = usePathname();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768) {
      toggleSidebar();
    }
  };

  return (
    <>
      <aside
        className={cn(
          'fixed md:relative z-50 h-full bg-card text-card-foreground border-r transition-transform duration-300 ease-in-out',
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
        <nav className="flex flex-col p-4 space-y-2">
            <Accordion type="single" collapsible defaultValue="item-1" className={cn(!isSidebarOpen && "hidden")}>
                <AccordionItem value="item-1" className="border-none">
                    <AccordionTrigger className="py-2 hover:no-underline hover:bg-muted rounded-md px-4 text-base">
                        <div className="flex items-center">
                            <LogIn className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                            <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>Login</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pl-8 pt-2 space-y-2">
                        {loginItems.map((item) => (
                             <Button
                                key={item.label}
                                variant={pathname === item.href ? 'secondary' : 'ghost'}
                                className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                                asChild
                              >
                              <Link href={item.href} onClick={handleLinkClick}>
                                <item.icon className={cn('h-5 w-5', isSidebarOpen && 'mr-4')} />
                                <span className={cn(isSidebarOpen ? 'inline' : 'hidden')}>{item.label}</span>
                              </Link>
                            </Button>
                        ))}
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
          {menuItems.map((item) => (
             <Button
                key={item.label}
                variant={pathname === item.href ? 'secondary' : 'ghost'}
                className={cn('w-full justify-start', !isSidebarOpen && 'justify-center')}
                onClick={!isSidebarOpen ? toggleSidebar : undefined}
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

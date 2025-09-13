'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Home, LogIn, Puzzle, GraduationCap, HelpCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/login', label: 'Login', icon: LogIn },
  { href: '/login', label: 'Quizzes', icon: Puzzle },
  { href: '/login', label: 'Lectures', icon: GraduationCap },
  { href: '/login', label: 'Help', icon: HelpCircle },
  { href: '/login', label: 'Contact Us', icon: Phone },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <SidebarTrigger />
          <span className="text-lg font-semibold">GameX</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <p className="text-xs text-muted-foreground text-center p-2 group-data-[collapsible=icon]:hidden">
          © {new Date().getFullYear()} GameX
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}

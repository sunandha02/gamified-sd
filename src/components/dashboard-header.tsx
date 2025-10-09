'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Bell, Award, Star, ChevronDown, LogOut } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

export default function DashboardHeader() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'game-2');
  const userState = useUser();
  const user = userState?.user;
  const userLoading = userState?.loading;
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/');
    }
  };

  const userDetails = {
    name: user?.displayName || user?.email || 'User',
    level: 5,
    xp: 75,
    badges: 4,
    avatarFallback: user?.email?.charAt(0).toUpperCase() || 'U',
  };


  return (
    <header className="sticky top-0 z-40 bg-card border-b">
      <div className="container mx-auto flex items-center justify-end p-2 h-16">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-6 w-6" />
            <span className="sr-only">Notifications</span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <span className="font-semibold">{userDetails.name}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64" align="end">
                <div className="p-4 flex flex-col items-center">
                    <Avatar className="h-20 w-20 border-2 border-primary mb-2">
                      {profileImage && <AvatarImage src={profileImage.imageUrl} alt={userDetails.name} />}
                      <AvatarFallback>{userDetails.avatarFallback}</AvatarFallback>
                    </Avatar>
                    <h2 className="text-lg font-bold text-foreground">{userDetails.name}</h2>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span>Level {userDetails.level}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Award className="w-4 h-4 text-primary" />
                            <span>{userDetails.badges} Badges</span>
                        </div>
                    </div>
                    <div className="w-full mt-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Progress value={userDetails.xp} className="h-2" />
                        <span className="text-xs font-semibold text-muted-foreground">{userDetails.xp} XP</span>
                      </div>
                    </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </header>
  );
}

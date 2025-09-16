'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Bell, Award, Star, ChevronDown } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const user = {
  name: 'Alex Doe',
  level: 5,
  xp: 75,
  badges: 4,
};

export default function DashboardHeader() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'game-2');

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
                <span className="font-semibold">{user.name}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64" align="end">
                <div className="p-4 flex flex-col items-center">
                    <Avatar className="h-20 w-20 border-2 border-primary mb-2">
                      {profileImage && <AvatarImage src={profileImage.imageUrl} alt={user.name} />}
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <h2 className="text-lg font-bold text-foreground">{user.name}</h2>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span>Level {user.level}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Award className="w-4 h-4 text-primary" />
                            <span>{user.badges} Badges</span>
                        </div>
                    </div>
                    <div className="w-full mt-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Progress value={user.xp} className="h-2" />
                        <span className="text-xs font-semibold text-muted-foreground">{user.xp} XP</span>
                      </div>
                    </div>
                </div>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </header>
  );
}

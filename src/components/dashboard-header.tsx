'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Bell, Award, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const user = {
  name: 'Alex Doe',
  level: 5,
  xp: 75,
  badges: 4,
};

export default function DashboardHeader() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'game-2');

  return (
    <header className="sticky top-0 z-40 bg-white/30 backdrop-blur-sm border-b border-white/20">
      <div className="container mx-auto flex items-center justify-end p-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="grid gap-1 text-right">
              <h1 className="text-xl font-bold text-foreground">{user.name}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground justify-end">
                  <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span>Level {user.level}</span>
                  </div>
                  <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-primary" />
                      <span>{user.badges} Badges</span>
                  </div>
              </div>
              <div className="w-full max-w-xs">
                <div className="flex items-center gap-2 mb-1">
                  <Progress value={user.xp} className="h-2" />
                  <span className="text-xs font-semibold text-muted-foreground">{user.xp} XP</span>
                </div>
              </div>
            </div>
            <Avatar className="h-16 w-16 border-2 border-primary">
              {profileImage && <AvatarImage src={profileImage.imageUrl} alt={user.name} />}
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
          </div>
          <Button variant="ghost" size="icon">
            <Bell className="h-6 w-6" />
            <span className="sr-only">Notifications</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

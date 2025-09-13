import Header from './header';
import Footer from './footer';
import { Button } from './ui/button';
import LectureSlideshow from './lecture-slideshow';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import GameSection from './game-section';
import EnvironmentalPictures from './environmental-pictures';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

export default function MainContent() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground animate-fade-in duration-1000">
      <Header />
      <main className="flex-grow container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-12">
          {/* Left Column */}
          <aside className="lg:col-span-1 xl:col-span-1 space-y-8">
            {/* Login/Register */}
            <Card className="shadow-md border">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Join Us</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col space-y-3">
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/login">Login</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/login">Register</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Slideshow */}
            <LectureSlideshow />
            
            {/* Search Bar */}
            <div className="relative">
              <h2 className="text-xl font-headline mb-4">Explore</h2>
              <Input placeholder="Search lectures, games..." className="pl-10 h-11" />
              <Search className="absolute left-3 top-[calc(50%+10px)] -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
          </aside>

          {/* Right Column */}
          <div className="lg:col-span-2 xl:col-span-3 space-y-12">
            <GameSection />
            <EnvironmentalPictures />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

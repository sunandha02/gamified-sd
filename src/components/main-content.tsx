import Header from './header';
import Footer from './footer';
import LectureSlideshow from './lecture-slideshow';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import GameSection from './game-section';
import EnvironmentalPictures from './environmental-pictures';

export default function MainContent() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground animate-fade-in duration-1000">
      <Header />
      <main className="flex-grow">
        <div className="w-full">
          <LectureSlideshow />
        </div>
        <div className="container mx-auto px-4 md:px-6 py-8 mt-8">
          <div className="space-y-12">
            {/* Search Bar */}
            <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:max-w-md">
              <h2 className="text-xl font-headline mb-4">Explore</h2>
              <Input placeholder="Search lectures, games..." className="pl-10 h-11" />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>

            <GameSection />
            <EnvironmentalPictures />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

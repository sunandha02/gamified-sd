import Footer from './footer';
import LectureSlideshow from './lecture-slideshow';
import GameSection from './game-section';
import EnvironmentalPictures from './environmental-pictures';
import HeroSection from './hero-section';
import ContactForm from './contact-form';

export default function MainContent() {
  return (
    <div className="flex flex-col min-h-screen text-foreground animate-fade-in duration-1000">
      <div className="flex-grow">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="space-y-12">
            <LectureSlideshow />
          </div>
        </div>
        <HeroSection />
        <div className="container mx-auto px-4 md:px-6 py-8 mt-8">
          <div className="space-y-12">
            <GameSection />
            <EnvironmentalPictures />
            <ContactForm />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
